"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"


// Icons
import {
  CheckCircle,
  Clock,
  Mail,
  Calendar,
  Users,
  Cog,
  Target,
  type Icon as LucideIcon,
} from "lucide-react"

// Config
import completionText, { IconKey } from "@/app/config/completionText"

const iconRegistry: Record<IconKey, LucideIcon> = {
  Clock,
  Mail,
  CheckCircle,
  Calendar,
}

export default function CompletionPage() {
  const router = useRouter()
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowSuccess(true), completionText.success.animationDelayMs)
    return () => clearTimeout(timer)
  }, [])

  const formattedDate = new Date().toLocaleDateString(
    completionText.footer.locale,
    completionText.footer.dateFormat
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-5">
              <div className="w-16 h-16 bg-brand rounded-lg flex items-center justify-center">
                <Image
                  src="/impactfactory_logo.png"
                  alt={completionText.header.logoAlt}
                  width={48}
                  height={48}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{completionText.header.title}</h1>
                <p className="text-gray-600">{completionText.header.subtitle}</p>
              </div>
            </div>
            <Badge
              variant="outline"
              className="border-green-600 text-green-700 bg-green-50 font-medium"
            >
              {completionText.header.stepBadge}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success */}
        <div className="text-center mb-12">
          <div
            className={`inline-flex items-center justify-center w-24 h-24 rounded-full transition-all duration-700 ${
              showSuccess ? "bg-green-100 scale-100" : "bg-gray-100 scale-90"
            }`}
          >
            <CheckCircle
              className={`transition-all duration-700 ${
                showSuccess ? "w-12 h-12 text-green-600" : "w-10 h-10 text-gray-400"
              }`}
            />
          </div>
          <h2
            className={`text-3xl font-bold mt-4 transition-opacity duration-700 ${
              showSuccess ? "opacity-100" : "opacity-0"
            }`}
          >
            {completionText.success.title}
          </h2>
          <p
            className={`text-gray-600 mt-2 max-w-2xl mx-auto transition-opacity duration-700 delay-200 ${
              showSuccess ? "opacity-100" : "opacity-0"
            }`}
          >
            {completionText.success.description}
          </p>
        </div>

        {/* Grid: Next steps + Summary */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Next Steps */}
          <Card className="lg:col-span-2 border-brand/50 bg-brand/5">
            <CardHeader>
              <CardTitle className="text-amber-900">{completionText.nextStepsCard.title}</CardTitle>
              <CardDescription className="text-amber-800">
                {completionText.nextStepsCard.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {completionText.nextStepsCard.steps.map((step, index) => {
                  const Icon = iconRegistry[step.icon]
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-brand" />
                      </div>
                      <div>
                        <h4 className="font-medium text-amber-900">{step.title}</h4>
                        <p className="text-sm text-amber-800 mt-0.5">{step.description}</p>
                        <Badge
                          variant="outline"
                          className="mt-2 border-brand/40 text-amber-800 text-xs"
                        >
                          {step.timeframe}
                        </Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>{completionText.summaryCard.title}</CardTitle>
                <CardDescription>{completionText.summaryCard.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-left p-3 bg-blue-50 rounded-lg flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center flex-shrink-0">
                    <Cog className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-blue-900">
                      {completionText.summaryCard.sections.tech.title}
                    </h4>
                  </div>
                </div>

                <div className="text-left p-3 bg-purple-50 rounded-lg flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-purple-900">
                      {completionText.summaryCard.sections.team.title}
                    </h4>
                  </div>
                </div>

                <div className="text-left p-3 bg-green-50 rounded-lg flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-green-900">
                      {completionText.summaryCard.sections.impact.title}
                    </h4>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => router.push("/")}
            size="lg"
            className="bg-brand hover:bg-brand/90 text-black font-bold px-8 py-3"
          >
            {completionText.buttons.dashboard}
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open(`mailto:${completionText.contact.email}`, "_blank")}
            size="lg"
          >
            <Mail className="w-4 h-4 mr-2" />
            {completionText.buttons.contact}
          </Button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            {completionText.footer.prefix} {formattedDate}
          </p>
        </div>

        {/* ElevenLabs Convai Widget */}
        {completionText.widget.enabled && (
          <div id={completionText.widget.widgetContainerId} />
        )}
      </main>

      {/* ElevenLabs Convai Widget Embed */}
      {completionText.widget.enabled && <ScriptWidget />}
    </div>
  )
}

function ScriptWidget() {
  useEffect(() => {
    const { scriptId, scriptSrc, widgetContainerId, agentId } = completionText.widget

    if (document.getElementById(scriptId)) return

    // Load script
    const script = document.createElement("script")
    script.src = scriptSrc
    script.async = true
    script.type = "text/javascript"
    script.id = scriptId
    document.body.appendChild(script)

    // Add widget element
    const widget = document.createElement("elevenlabs-convai")
    widget.setAttribute("agent-id", agentId)
    document.getElementById(widgetContainerId)?.appendChild(widget)
  }, [])

  return null
}
