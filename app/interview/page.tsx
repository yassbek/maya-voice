"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { useConversation } from "@elevenlabs/react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MicOff, Phone, PhoneOff, Volume2, MessageSquare, User } from "lucide-react"
import interviewText from "@/app/config/interviewText"

type TranscriptEntry = { role: "user" | "ai"; text: string; timestamp: string }

export default function InterviewPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const applicationId = searchParams.get("applicationId")

  const [isConnected, setIsConnected] = useState(false)
  const [isMuted] = useState(false)
  const [isCameraOff] = useState(false)
  const [hasPermissions, setHasPermissions] = useState(false)
  const [permissionError, setPermissionError] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [connectionError, setConnectionError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([])

  const appendToTranscript = useCallback((role: "user" | "ai", text: string) => {
    setTranscript(prev => [...prev, { role, text, timestamp: new Date().toISOString() }])
  }, [])

  const conversation = useConversation({
    onConnect: () => {
      setIsConnected(true)
      setConnecting(false)
      setConnectionError(null)
    },
    onDisconnect: () => {
      setIsConnected(false)
      setConnecting(false)
    },
    onMessage: (props: { message: string; source: "user" | "ai" }) => {
      appendToTranscript(props.source, props.message)
    },
    onError: (error: { message?: string } | string) => {
      const message = typeof error === "string" ? error : error?.message || "Unknown error"
      setConnectionError(message)
      setConnecting(false)
    },
  })

  useEffect(() => {
    let didCancel = false
    async function setupCamera() {
      setPermissionError(null)
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setPermissionError(interviewText.errors.noMediaSupport)
          return
        }
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        if (didCancel) return
        streamRef.current = mediaStream
        setHasPermissions(true)
      } catch {
        setPermissionError(interviewText.errors.permissionRequired)
        setHasPermissions(false)
      }
    }
    setupCamera()
    return () => {
      didCancel = true
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  useEffect(() => {
    if (hasPermissions && !isCameraOff && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
    }
  }, [hasPermissions, isCameraOff])

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (isConnected) conversation.endSession()
    }
    window.addEventListener("beforeunload", handleBeforeUnload)
    return () => window.removeEventListener("beforeunload", handleBeforeUnload)
  }, [conversation, isConnected])

  const startInterview = async () => {
    setConnectionError(null)
    if (!hasPermissions) {
      setPermissionError(interviewText.errors.missingPermissions)
      return
    }
    setConnecting(true)
    try {
      await conversation.startSession({
        agentId: "nIUEIdEBk48Ul9rgT1Fp",
        connectionType: "webrtc",
      })
    } catch (error) {
      let message = interviewText.errors.startInterviewFailed
      if (error instanceof Error) message = error.message
      setConnectionError(message)
      setConnecting(false)
    }
  }

  const sendTranscriptToDirectus = async (): Promise<string | null> => {
    if (transcript.length === 0) return null
    const url = `${process.env.NEXT_PUBLIC_DIRECTUS_URL}/items/development_collection`
    const token = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN
    if (!token) {
      console.error(interviewText.errors.missingToken)
      return null
    }
    const payload = {
      transcript,
      application_id: applicationId || null,
      created_at: new Date().toISOString(),
    }
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        console.error("Fehler beim Speichern in Directus:", await response.text())
        return null
      }
      const data = await response.json()
      return data?.data?.id ?? null
    } catch (err) {
      console.error("Netzwerkfehler beim Senden an Directus:", err)
      return null
    }
  }

  const endInterview = async () => {
    await conversation.endSession()
    const newRecordId = await sendTranscriptToDirectus()
    const params = new URLSearchParams(searchParams)
    if (newRecordId) params.set("recordId", String(newRecordId))
    router.push(`/completion?${params.toString()}`)
    fetch("/api/analyze-transcript", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript, applicationId, recordId: newRecordId }),
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-5">
              <div className="w-16 h-16 bg-brand rounded-lg flex items-center justify-center">
                <Image src="/impactfactory_logo.png" alt="Impact Factory Logo" width={48} height={48} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{interviewText.header.title}</h1>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-gray-600">{interviewText.header.subtitle}</p>
                  <Badge
                    variant="outline"
                    className={`px-2 py-0.5 text-xs ${
                      isConnected
                        ? "border-green-500 text-green-600 bg-green-50"
                        : "border-gray-300 text-gray-600 bg-gray-50"
                    }`}
                  >
                    {isConnected ? interviewText.status.live : interviewText.status.offline}
                  </Badge>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="border-brand text-brand bg-brand/10 font-medium">
              {interviewText.header.stepBadge}
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {isConnected ? interviewText.intro.connectedTitle : interviewText.intro.disconnectedTitle}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isConnected ? interviewText.intro.connectedDescription : interviewText.intro.disconnectedDescription}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Dein Video */}
              <Card className="overflow-hidden border-2 border-gray-200 shadow-lg">
                <CardContent className="p-0 relative">
                  <div className="aspect-video bg-gray-100">
                    {hasPermissions && !isCameraOff ? (
                      <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <div className="text-center text-gray-500">
                          <User className="w-10 h-10 mx-auto mb-2" />
                          <p className="font-medium">
                            {!hasPermissions ? interviewText.video.cameraRequired : interviewText.video.cameraOff}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">{interviewText.video.youLabel}</span>
                  </div>
                  {isMuted && (
                    <div className="absolute top-4 right-4 bg-red-500 p-2 rounded-full shadow-lg">
                      <MicOff className="w-4 h-4 text-white" />
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* KI-Agent */}
              <Card className="overflow-hidden border-2 border-brand shadow-lg">
                <CardContent className="p-0 relative">
                  <div className="aspect-video bg-gradient-to-br from-brand via-amber-400 to-yellow-400 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                        <MessageSquare className="w-12 h-12 text-white" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-1">{interviewText.aiAgent.name}</h3>
                      <p className="text-white text-sm opacity-90">{interviewText.aiAgent.org}</p>
                      {conversation.isSpeaking && (
                        <div className="mt-3 flex items-center justify-center space-x-1.5">
                          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                          <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                          <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">{interviewText.aiAgent.label}</span>
                  </div>
                  {conversation.isSpeaking && (
                    <div className="absolute top-4 right-4 bg-white/30 p-2 rounded-full shadow-lg animate-pulse">
                      <Volume2 className="w-5 h-5 text-white" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex items-center justify-center py-6">
            {!isConnected ? (
              <Button
                onClick={startInterview}
                disabled={!hasPermissions || connecting}
                className="bg-brand hover:bg-brand/90 text-black font-bold px-8 py-4 text-lg rounded-full shadow-lg transition-all duration-200 transform hover:scale-105 disabled:bg-gray-300 disabled:scale-100"
              >
                <Phone className="w-5 h-5 mr-3" />
                {connecting ? interviewText.buttons.connecting : interviewText.buttons.start}
              </Button>
            ) : (
              <Button
                onClick={endInterview}
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 text-lg rounded-full shadow-lg transition-all duration-200 transform hover:scale-105"
              >
                <PhoneOff className="w-5 h-5 mr-3" />
                {interviewText.buttons.end}
              </Button>
            )}
          </div>

          {(permissionError || connectionError) && (
            <div className="text-center">
              <div className="inline-flex items-center bg-red-50 px-5 py-2 rounded-full border border-red-200">
                <span className="text-red-700 font-medium">{permissionError || connectionError}</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
