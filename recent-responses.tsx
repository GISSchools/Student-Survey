"use client"

import { Badge } from "@/components/ui/badge"

interface Response {
  id: string
  school: string
  level: string
  course: string
  challenges: string[]
  biggest_struggle: string
  willing_to_pay: boolean | null
  created_at: string
}

interface RecentResponsesProps {
  responses: Response[]
}

export function RecentResponses({ responses }: RecentResponsesProps) {
  if (responses.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        No responses yet. Share the survey to start collecting data!
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {responses.map((response) => (
        <div
          key={response.id}
          className="rounded-lg border border-border bg-card p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-card-foreground">{response.course}</span>
                <Badge variant="secondary">{response.level}</Badge>
                {response.willing_to_pay && (
                  <Badge variant="default">Willing to Pay</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{response.school}</p>
            </div>
            <span className="text-xs text-muted-foreground">
              {new Date(response.created_at).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          <div className="mt-3">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Biggest Struggle:</span>{" "}
              {response.biggest_struggle.length > 150
                ? response.biggest_struggle.substring(0, 150) + "..."
                : response.biggest_struggle}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {response.challenges?.slice(0, 3).map((challenge) => (
              <Badge key={challenge} variant="outline" className="text-xs">
                {challenge.length > 30 ? challenge.substring(0, 30) + "..." : challenge}
              </Badge>
            ))}
            {response.challenges?.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{response.challenges.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
