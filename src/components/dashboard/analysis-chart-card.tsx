"use client"

/**
 * @fileOverview A card component that displays a bar chart for gene expression analysis.
 * This component is used on the main dashboard to visualize sample experimental data.
 *
 * @module components/dashboard/analysis-chart-card
 *
 * @component AnalysisChartCard
 * @description Renders a card containing a Recharts bar chart to display gene expression levels.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The rendered card with the analysis chart.
 */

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

/**
 * @const {object[]} chartData - Sample data for the gene expression chart.
 * @property {string} gene - The name of the gene.
 * @property {number} expression - The expression level of the gene.
 */
const chartData = [
  { gene: "Gene A", expression: 186 },
  { gene: "Gene B", expression: 305 },
  { gene: "Gene C", expression: 237 },
  { gene: "Gene D", expression: 173 },
  { gene: "Gene E", expression: 209 },
  { gene: "Gene F", expression: 214 },
]

/**
 * @const {object} chartConfig - Configuration for the chart's visual properties.
 * @property {object} expression - Configuration for the 'expression' data key.
 * @property {string} expression.label - The display label for the data.
 * @property {string} expression.color - The color of the bar.
 */
const chartConfig = {
  expression: {
    label: "Expression",
    color: "hsl(var(--primary))",
  },
}

/**
 * The main component for the Gene Expression Analysis chart card.
 * @returns {React.ReactElement} A card displaying a bar chart of gene expression data.
 */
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
