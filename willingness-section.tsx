"use client"

import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel } from "@/components/ui/field"
import type { SurveyData } from "@/lib/survey-types"
import { PRICE_RANGES } from "@/lib/survey-types"

interface WillingnessSectionProps {
  data: SurveyData
  onUpdate: (updates: Partial<SurveyData>) => void
}

export function WillingnessSection({ data, onUpdate }: WillingnessSectionProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-muted/50 p-4">
        <p className="text-sm text-muted-foreground">
          We&apos;re exploring whether students would invest in high-quality academic tools. 
          Your honest response helps us determine pricing and accessibility.
        </p>
      </div>

      <Field>
        <FieldLabel>
          Would you be willing to pay for a tool that genuinely helps you improve academically?{" "}
          <span className="text-destructive">*</span>
        </FieldLabel>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onUpdate({ willingToPay: true })}
            className={cn(
              "rounded-lg border p-4 text-center transition-colors",
              data.willingToPay === true
                ? "border-primary bg-primary/5 text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/50"
            )}
          >
            <span className="font-medium">Yes</span>
            <p className="mt-1 text-xs text-muted-foreground">
              I would invest in quality tools
            </p>
          </button>
          <button
            type="button"
            onClick={() => onUpdate({ willingToPay: false, priceRange: "" })}
            className={cn(
              "rounded-lg border p-4 text-center transition-colors",
              data.willingToPay === false
                ? "border-primary bg-primary/5 text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/50"
            )}
          >
            <span className="font-medium">No</span>
            <p className="mt-1 text-xs text-muted-foreground">
              I prefer free resources only
            </p>
          </button>
        </div>
      </Field>

      {data.willingToPay === true && (
        <Field>
          <FieldLabel htmlFor="price-range">
            What price range would you be comfortable with?
          </FieldLabel>
          <Select
            value={data.priceRange}
            onValueChange={(value) => onUpdate({ priceRange: value })}
          >
            <SelectTrigger id="price-range">
              <SelectValue placeholder="Select a price range" />
            </SelectTrigger>
            <SelectContent>
              {PRICE_RANGES.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      )}
    </div>
  )
}
