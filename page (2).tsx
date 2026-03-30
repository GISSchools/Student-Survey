"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { StudentProfileSection } from "@/components/survey/student-profile-section"
import { ChallengesSection } from "@/components/survey/challenges-section"
import { DeepInsightSection } from "@/components/survey/deep-insight-section"
import { SolutionsSection } from "@/components/survey/solutions-section"
import { WillingnessSection } from "@/components/survey/willingness-section"
import { ContactSection } from "@/components/survey/contact-section"
import type { SurveyData } from "@/lib/survey-types"
import { submitSurvey } from "./actions"

const STEPS = [
  { id: 1, name: "Profile", description: "Your academic background" },
  { id: 2, name: "Challenges", description: "What you struggle with" },
  { id: 3, name: "Deep Insight", description: "Your biggest struggle" },
  { id: 4, name: "Solutions", description: "How you cope currently" },
  { id: 5, name: "Willingness", description: "Your investment readiness" },
  { id: 6, name: "Contact", description: "Stay connected (optional)" },
]

export default function SurveyPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<SurveyData>({
    school: "",
    level: "",
    course: "",
    challenges: [],
    biggestStruggle: "",
    currentSolutions: "",
    willingToPay: null,
    priceRange: "",
    email: "",
    whatsapp: "",
  })

  const updateFormData = (updates: Partial<SurveyData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const progress = (currentStep / STEPS.length) * 100

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.school && formData.level && formData.course
      case 2:
        return formData.challenges.length > 0
      case 3:
        return formData.biggestStruggle.trim().length >= 10
      case 4:
        return formData.currentSolutions.trim().length >= 10
      case 5:
        return formData.willingToPay !== null
      case 6:
        return true // Contact is optional
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const result = await submitSurvey(formData)
      if (result.success) {
        router.push("/thank-you")
      }
    } catch (error) {
      console.error("Error submitting survey:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <span className="text-sm font-medium text-foreground">
            Step {currentStep} of {STEPS.length}
          </span>
        </div>
        <div className="mx-auto max-w-2xl px-4 pb-4">
          <Progress value={progress} className="h-2" />
        </div>
      </header>

      {/* Form Content */}
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">{STEPS[currentStep - 1].name}</h1>
          <p className="mt-1 text-muted-foreground">{STEPS[currentStep - 1].description}</p>
        </div>

        {currentStep === 1 && (
          <StudentProfileSection data={formData} onUpdate={updateFormData} />
        )}
        {currentStep === 2 && (
          <ChallengesSection data={formData} onUpdate={updateFormData} />
        )}
        {currentStep === 3 && (
          <DeepInsightSection data={formData} onUpdate={updateFormData} />
        )}
        {currentStep === 4 && (
          <SolutionsSection data={formData} onUpdate={updateFormData} />
        )}
        {currentStep === 5 && (
          <WillingnessSection data={formData} onUpdate={updateFormData} />
        )}
        {currentStep === 6 && (
          <ContactSection data={formData} onUpdate={updateFormData} />
        )}

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {currentStep < STEPS.length ? (
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="gap-2"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  Submit Survey
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </main>
  )
}
