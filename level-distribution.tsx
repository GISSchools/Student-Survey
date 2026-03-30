"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface LevelDistributionProps {
  data: Array<{ name: string; count: number }>
}

const COLORS = [
  "oklch(0.55 0.2 145)",   // primary green
  "oklch(0.65 0.18 40)",   // accent orange
  "oklch(0.6 0.15 250)",   // blue
  "oklch(0.7 0.15 320)",   // pink
  "oklch(0.65 0.1 80)",    // yellow
  "oklch(0.5 0.1 200)",    // teal
]

export function LevelDistribution({ data }: LevelDistributionProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
        No data available yet
      </div>
    )
  }

  return (
    <ChartContainer
      config={Object.fromEntries(
        data.map((item, index) => [
          item.name,
          { label: item.name, color: COLORS[index % COLORS.length] },
        ])
      )}
      className="h-[300px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent />} />
          <Pie
            data={data}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
