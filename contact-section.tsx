"use client"

import { Input } from "@/components/ui/input"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import type { SurveyData } from "@/lib/survey-types"

interface ContactSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function ContactSection({ data, onUpdate }: ContactSectionProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
        <p className="text-sm text-foreground">
          <strong>This section is completely optional.</strong> If you&apos;d like to get early access 
          to our platform and receive updates, share your contact details below.
        </p>
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">
            Email Address <span className="text-muted-foreground">(optional)</span>
          </FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={data.email}
            onChange={(e) => onUpdate({ email: e.target.value })}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="whatsapp">
            WhatsApp Number <span className="text-muted-foreground">(optional)</span>
          </FieldLabel>
          <Input
            id="whatsapp"
            type="tel"
            placeholder="e.g., 08012345678"
            value={data.whatsapp}
            onChange={(e) => onUpdate({ whatsapp: e.target.value })}
          />
        </Field>
      </FieldGroup>

      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <p className="text-xs text-muted-foreground">
          We respect your privacy. Your contact information will only be used to send you 
          updates about the platform and early access opportunities. You can opt out at any time.
        </p>
      </div>
    </div>
  )
}
