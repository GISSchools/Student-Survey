"use client"

import { Textarea } from "@/components/ui/textarea"
import { Field, FieldLabel } from "@/components/ui/field"
import type { SurveyData } from "@/lib/survey-types"

interface SolutionsSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function SolutionsSection({ data, onUpdate }: SolutionsSectionProps) {
  const characterCount = data.currentSolutions.length
  const minCharacters = 10

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          Understanding how you currently try to solve your academic challenges helps us 
          build better tools that fit into your existing workflow.
        </p>
      </div>

      <Field>
        <FieldLabel htmlFor="current-solutions">
          How are you currently trying to solve your academic struggles? <span className="text-destructive">*</span>
        </FieldLabel>
        <Textarea
          id="current-solutions"
          placeholder="For example: 'I watch YouTube tutorials, form study groups with friends, use past questions from seniors, or try to read textbooks on my own...'"
          value={data.currentSolutions}
          onChange={(e) => onUpdate({ currentSolutions: e.target.value })}
          rows={5}
          className="resize-none"
        />
        <p className={`text-sm ${characterCount >= minCharacters ? "text-muted-foreground" : "text-destructive"}`}>
          {characterCount} characters (minimum {minCharacters})
        </p>
      </Field>
    </div>
  )
}
