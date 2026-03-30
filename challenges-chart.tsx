"use client"

import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface ChallengesChartProps {
  data: Array<{ name: string; count: number }>
}

export function ChallengesChart({ data }: ChallengesChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
        No data available yet
      </div>
    )
  }

  // Truncate long labels
  const chartData = data.map((item) => ({
    ...item,
    shortName: item.name.length > 25 ? item.name.substring(0, 25) + "..." : item.name,
  }))

  return (
    <ChartContainer
      config={{
        count: {
          label: "Responses",
          color: "var(--color-primary)",
        },
      }}
      className="h-[300px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20 }}>
          <XAxis type="number" />
          <YAxis
            type="category"
            dataKey="shortName"
            width={150}
            tick={{ fontSize: 12 }}
          />
          <ChartTooltip
            content={<ChartTooltipContent />}
            cursor={{ fill: "var(--color-muted)" }}
          />
          <Bar
            dataKey="count"
            fill="var(--color-primary)"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
