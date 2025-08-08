"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"

// Icons
import {
  CheckCircle,
  Lightbulb,
  Target,
  Users,
  Cog,
  ArrowRight,
  Info,
  type Icon as LucideIcon,
} from "lucide-react"

// Config
import preparationText, { IconKey } from "@/app/config/preparationText"

const iconRegistry: Record<IconKey, LucideIcon> = {
  Cog,
  Users,
  Target,
  Lightbulb,
  ArrowRight,
  Info,
  CheckCircle,
}

export default function PreparationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({})
  const [isReady, setIsReady] = useState(false)

  const handleCheckboxChange = (index: number, checked: boolean) => {
    const newCheckedItems = { ...checkedItems, [index]: checked }
    setCheckedItems(newCheckedItems)
    const allChecked = preparationText.checklistCard.items.every((_, i) => newCheckedItems[i])
    setIsReady(allChecked)
  }

  const handleStartInterview = () => {
    const params = new URLSearchParams(searchParams)
    router.push(`/interview?${params.toString()}`)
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
                  alt={preparationText.header.logoAlt}
                  width={48}
                  height={48}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{preparationText.header.title}</h1>
                <p className="text-gray-600">{preparationText.header.subtitle}</p>
              </div>
            </div>
            <Badge variant="outline" className="border-brand text-brand">
              {preparationText.header.stepBadge}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Intro Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {(() => {
                const Icon = iconRegistry.Lightbulb
                return <Icon className="w-5 h-5 text-brand" />
              })()}
              <span>{preparationText.introCard.title}</span>
            </CardTitle>
            <CardDescription>{preparationText.introCard.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-gray-700 mb-4">
              {/* Optional: zusätzlicher Fließtext könnte hier aus der Config kommen */}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                {(() => {
                  const Icon = iconRegistry.Info
                  return <Icon className="w-5 h-5 text-blue-600 mt-0.5" />
                })()}
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">{preparationText.introCard.infoBox.title}</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    {preparationText.introCard.infoBox.bullets.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Areas */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{preparationText.areasTitle}</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            {preparationText.areas.map((area, index) => {
              const Icon = iconRegistry[area.icon]
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-brand/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-5 h-5 text-brand" />
                      </div>
                      <span>{area.title}</span>
                    </CardTitle>
                    <CardDescription>{area.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {area.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-brand rounded-full mt-2 flex-shrink-0" />
                          <p className="text-sm text-gray-700">{topic}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Checklist */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{preparationText.checklistCard.title}</CardTitle>
            <CardDescription>{preparationText.checklistCard.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {preparationText.checklistCard.items.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Checkbox
                    id={`checklist-${index}`}
                    checked={checkedItems[index] || false}
                    onCheckedChange={(checked) => handleCheckboxChange(index, checked as boolean)}
                    className="mt-1"
                  />
                  <label
                    htmlFor={`checklist-${index}`}
                    className={`text-sm cursor-pointer ${
                      checkedItems[index] ? "text-gray-900 line-through decoration-brand" : "text-gray-700"
                    }`}
                  >
                    {item}
                  </label>
                </div>
              ))}
            </div>

            {isReady && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  {(() => {
                    const Icon = iconRegistry.CheckCircle
                    return <Icon className="w-5 h-5 text-green-600" />
                  })()}
                  <p className="font-medium text-green-900">{preparationText.checklistCard.readyBanner.title}</p>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  {preparationText.checklistCard.readyBanner.description}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button
            onClick={handleStartInterview}
            disabled={!isReady}
            className="bg-brand hover:bg-brand/90 text-black font-medium px-8 py-3 disabled:bg-gray-300 disabled:cursor-not-allowed"
            size="lg"
          >
            {preparationText.buttons.start}
            {(() => {
              const Icon = iconRegistry.ArrowRight
              return <Icon className="w-4 h-4 ml-2" />
            })()}
          </Button>
          <Button variant="outline" onClick={() => router.push("/")} size="lg">
            {preparationText.buttons.back}
          </Button>
        </div>
      </main>
    </div>
  )
}
