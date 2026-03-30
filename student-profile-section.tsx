"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import type { SurveyData } from "@/lib/survey-types"
import { LEVELS, NIGERIAN_UNIVERSITIES } from "@/lib/survey-types"

interface StudentProfileSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function StudentProfileSection({ data, onUpdate }: StudentProfileSectionProps) {
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="school">
          School / University <span className="text-destructive">*</span>
        </FieldLabel>
        <Select value={data.school} onValueChange={(value) => onUpdate({ school: value })}>
          <SelectTrigger id="school">
            <SelectValue placeholder="Select your school" />
          </SelectTrigger>
          <SelectContent>
            {NIGERIAN_UNIVERSITIES.map((uni) => (
              <SelectItem key={uni} value={uni}>
                {uni}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field>
        <FieldLabel htmlFor="level">
          Current Level <span className="text-destructive">*</span>
        </FieldLabel>
        <Select value={data.level} onValueChange={(value) => onUpdate({ level: value })}>
          <SelectTrigger id="level">
            <SelectValue placeholder="Select your level" />
          </SelectTrigger>
          <SelectContent>
            {LEVELS.map((level) => (
              <SelectItem key={level} value={level}>
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field>
        <FieldLabel htmlFor="course">
          Course of Study <span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          id="course"
          placeholder="e.g., Mechanical Engineering, Computer Science"
          value={data.course}
          onChange={(e) => onUpdate({ course: e.target.value })}
        />
      </Field>
    </FieldGroup>
  )
}
