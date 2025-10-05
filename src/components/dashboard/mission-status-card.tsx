import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, Signal, Thermometer, Zap } from "lucide-react"

export default function MissionStatusCard() {
  const StatusItem = ({ icon, label, value, unit, colorClass }: { icon: React.ReactNode, label: string, value: string, unit: string, colorClass?: string }) => (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-muted-foreground">{label}</span>
      </div>
      <span className={`font-mono font-medium ${colorClass}`}>{value} <span className="text-sm text-muted-foreground">{unit}</span></span>
    </div>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Mission Status: Orbit Node</CardTitle>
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
          label="Radiation Levels"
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
