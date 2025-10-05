"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { gene: "Gene A", expression: 186 },
  { gene: "Gene B", expression: 305 },
  { gene: "Gene C", expression: 237 },
  { gene: "Gene D", expression: 173 },
  { gene: "Gene E", expression: 209 },
  { gene: "Gene F", expression: 214 },
]

const chartConfig = {
  expression: {
    label: "Expression",
    color: "hsl(var(--primary))",
  },
}

export default function AnalysisChartCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Gene Expression Analysis</CardTitle>
        <CardDescription>Sample data from microgravity experiment</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="gene"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 6)}
            />
            <YAxis />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="expression" fill="var(--color-expression)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
