/**
 * @fileOverview A card component that displays the current status of the mission.
 * This includes key telemetry data like connectivity, radiation levels, and system health.
 *
 * @module components/dashboard/mission-status-card
 *
 * @component MissionStatusCard
 * @description Renders a card with a list of mission-critical status items.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The rendered mission status card.
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, Signal, Thermometer, Zap } from "lucide-react"

/**
 * A sub-component to render a single status item within the MissionStatusCard.
 * @param {object} props - The props for the component.
 * @param {React.ReactNode} props.icon - The icon to display for the status item.
 * @param {string} props.label - The label for the status item.
 * @param {string} props.value - The value of the status item.
 * @param {string} props.unit - The unit for the value.
 * @param {string} [props.colorClass] - Optional Tailwind CSS class for the value's color.
 * @returns {React.ReactElement} A single status item row.
 */
const StatusItem = ({ icon, label, value, unit, colorClass }: { icon: React.ReactNode, label: string, value: string, unit: string, colorClass?: string }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-muted-foreground">{label}</span>
    </div>
    <span className={`font-mono font-medium ${colorClass}`}>{value} <span className="text-sm text-muted-foreground">{unit}</span></span>
  </div>
)

/**
 * The main component for displaying mission status.
 * It shows various telemetry data points in a styled card.
 * @returns {React.ReactElement} The rendered card with mission status information.
 */
export default function MissionStatusCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Mission Status: Orbit Node</CardTitle>
        <CardDescription>Real-time telemetry from the station.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <StatusItem
          icon={<Signal className="text-primary" />}
          label="Connectivity"
          value="2.1"
          unit="Gbps"
          colorClass="text-green-400"
        />
        <Separator />
        <StatusItem
          icon={<Zap className="text-yellow-400" />}
          label="Radiation"
          value="1.5"
          unit="mSv/day"
          colorClass="text-yellow-400"
        />
        <Separator />
        <StatusItem
          icon={<Thermometer className="text-rose-500" />}
          label="Internal Temp"
          value="22.5"
          unit="°C"
        />
        <Separator />
        <StatusItem
          icon={<Shield className="text-cyan-400" />}
          label="System Health"
          value="99.8"
          unit="%"
          colorClass="text-cyan-400"
        />
      </CardContent>
    </Card>
  )
}
