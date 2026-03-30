"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SurveyData } from "@/lib/survey-types"
import { ACADEMIC_CHALLENGES } from "@/lib/survey-types"

interface ChallengesSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function ChallengesSection({ data, onUpdate }: ChallengesSectionProps) {
  const toggleChallenge = (challenge: string) => {
    const newChallenges = data.challenges.includes(challenge)
      ? data.challenges.filter((c) => c !== challenge)
      : [...data.challenges, challenge]
    onUpdate({ challenges: newChallenges })
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Select all the challenges that apply to you. You can choose multiple options.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {ACADEMIC_CHALLENGES.map((challenge) => {
          const isSelected = data.challenges.includes(challenge)
          return (
            <button
              key={challenge}
              type="button"
              onClick={() => toggleChallenge(challenge)}
              className={cn(
                "flex items-center gap-3 rounded-lg border p-4 text-left transition-colors",
                isSelected
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <div
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded border",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input"
                )}
              >
                {isSelected && <Check className="h-3 w-3" />}
              </div>
              <span className="text-sm">{challenge}</span>
            </button>
          )
        })}
      </div>
      <p className="text-sm text-muted-foreground">
        Selected: {data.challenges.length} challenge{data.challenges.length !== 1 ? "s" : ""}
      </p>
    </div>
  )
}
