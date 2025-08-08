"use client"

import Image from "next/image"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Icons
import {
  CheckCircle,
  Clock,
  User,
  MessageSquare,
  Camera,
  Mic,
  type Icon as LucideIcon,
} from "lucide-react"

// Config
import startText, { IconKey } from "@/app/config/startText"

const iconRegistry: Record<IconKey, LucideIcon> = {
  CheckCircle,
  Clock,
  User,
  MessageSquare,
}

export default function StartPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const userInfo = {
    name: searchParams.get("name") || "Bewerber*in",
    company: searchParams.get("startup") || "Dein Startup",
  }

  const handleContinue = () => {
    const params = new URLSearchParams(searchParams)
    router.push(`/preparation?${params.toString()}`)
  }

  const getStepStatus = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "current":
        return "bg-brand/20 text-amber-800 border-brand"
      case "pending":
      default:
        return "bg-gray-100 text-gray-600 border-gray-200"
    }
  }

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
                  alt={startText.header.logoAlt}
                  width={48}
                  height={48}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{startText.header.title}</h1>
                <p className="text-gray-600">{startText.header.subtitle}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium text-gray-900">{userInfo.name}</p>
              <p className="text-sm text-gray-600">{userInfo.company}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">{startText.welcomeCard.title}</CardTitle>
            <CardDescription>{startText.welcomeCard.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">{startText.welcomeCard.paragraph}</p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">{startText.welcomeCard.infoBox.title}</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                {startText.welcomeCard.infoBox.bullets.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Steps */}
          <Card>
            <CardHeader>
              <CardTitle>{startText.stepsCard.title}</CardTitle>
              <CardDescription>{startText.stepsCard.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {startText.stepsCard.steps.map((step) => {
                  const Icon = iconRegistry[step.icon]
                  return (
                    <div key={step.id} className="flex items-start space-x-4">
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2 ${getStepStatus(
                          step.status
                        )}`}
                      >
                        {step.status === "completed" ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : step.status === "current" ? (
                          <Clock className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4
                          className={`font-medium ${
                            step.status === "current"
                              ? "text-gray-900"
                              : step.status === "completed"
                              ? "text-green-800"
                              : "text-gray-500"
                          }`}
                        >
                          {step.title}
                        </h4>
                        <p
                          className={`text-sm ${
                            step.status === "current"
                              ? "text-gray-600"
                              : step.status === "completed"
                              ? "text-green-600"
                              : "text-gray-400"
                          }`}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Tech check */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>{startText.techCheckCard.title}</span>
              </CardTitle>
              <CardDescription>{startText.techCheckCard.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <Camera className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-900">{startText.techCheckCard.camera.title}</p>
                    <p className="text-sm text-green-700">{startText.techCheckCard.camera.note}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <Mic className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-900">{startText.techCheckCard.mic.title}</p>
                    <p className="text-sm text-green-700">{startText.techCheckCard.mic.note}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Hinweis:</strong> {startText.techCheckCard.hint}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button
            onClick={handleContinue}
            className="bg-brand hover:bg-brand/90 text-black font-bold px-8 py-3"
            size="lg"
          >
            {startText.buttons.continue}
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open(`mailto:${startText.buttons.helpEmail}`, "_blank")}
            size="lg"
          >
            {startText.buttons.help}
          </Button>
        </div>
      </main>
    </div>
  )
}
