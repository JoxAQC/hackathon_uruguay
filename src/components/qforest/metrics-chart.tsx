"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

interface MetricsChartProps {
  data: {
    totalCost: number;
    potentialCO2Impact: number;
    optimizedAreas: number;
    efficiency: number;
  }
}

export function MetricsChart({ data }: MetricsChartProps) {
  const chartData = [
    { name: "Costo Total", value: data.totalCost, fill: "var(--color-cost)" },
    { name: "Impacto CO2 (t)", value: data.potentialCO2Impact, fill: "var(--color-co2)" },
    { name: "Áreas Opt.", value: data.optimizedAreas, fill: "var(--color-areas)" },
    { name: "Eficiencia (%)", value: data.efficiency, fill: "var(--color-efficiency)" },
  ];

  const chartConfig = {
    cost: { label: "Costo", color: "hsl(var(--chart-1))" },
    co2: { label: "CO2", color: "hsl(var(--chart-2))" },
    areas: { label: "Áreas", color: "hsl(var(--chart-3))" },
    efficiency: { label: "Eficiencia", color: "hsl(var(--chart-4))" },
  }

  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
          />
          <Tooltip
              cursor={false}
              content={<ChartTooltipContent 
                  formatter={(value) => typeof value === 'number' ? value.toLocaleString() : value}
                  indicator="dot"
              />}
          />
          <Bar dataKey="value" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
