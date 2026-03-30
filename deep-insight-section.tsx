"use client"

import { Textarea } from "@/components/ui/textarea"
import { Field, FieldLabel } from "@/components/ui/field"
import type { SurveyData } from "@/lib/survey-types"

interface DeepInsightSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function DeepInsightSection({ data, onUpdate }: DeepInsightSectionProps) {
  const characterCount = data.biggestStruggle.length
  const minCharacters = 10

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <p className="text-sm text-foreground">
          This is the most important question. Please be as specific and honest as possible. 
          Your response helps us understand the real problems students face.
        </p>
      </div>

      <Field>
        <FieldLabel htmlFor="biggest-struggle">
          What is your biggest academic struggle right now? <span className="text-destructive">*</span>
        </FieldLabel>
        <Textarea
          id="biggest-struggle"
          placeholder="Describe your biggest challenge in detail. For example: 'I find it hard to understand complex engineering concepts because the materials are outdated and lecturers don't explain well...'"
          value={data.biggestStruggle}
          onChange={(e) => onUpdate({ biggestStruggle: e.target.value })}
          rows={6}
          className="resize-none"
        />
        <p className={`text-sm ${characterCount >= minCharacters ? "text-muted-foreground" : "text-destructive"}`}>
          {characterCount} characters (minimum {minCharacters})
        </p>
      </Field>
    </div>
  )
}
