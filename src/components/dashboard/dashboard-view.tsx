import type { View } from "@/app/page";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Atom, BrainCircuit, Share2 } from "lucide-react";
import AnalysisChartCard from "./analysis-chart-card";
import MissionStatusCard from "./mission-status-card";
import RecentActivityCard from "./recent-activity-card";

type DashboardViewProps = {
  setActiveView: (view: View) => void;
};

export function DashboardView({ setActiveView }: DashboardViewProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Atom className="text-primary" />
              Molecular Interaction
            </CardTitle>
            <CardDescription>Infer novel molecular interactions from omics data under microgravity conditions.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setActiveView('interactions')}>Start Analysis</Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <BrainCircuit className="text-primary" />
              AI Knowledge Base
            </CardTitle>
            <CardDescription>Ask complex scientific questions and receive evidence-based answers from the AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setActiveView('knowledge')}>Query AI</Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Share2 className="text-primary" />
              Graph Explorer
            </CardTitle>
            <CardDescription>Visually explore the semantic knowledge graph of biological entities and their relationships.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setActiveView('graph')}>Launch Explorer</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <AnalysisChartCard />
        </div>
        <div className="lg:col-span-2">
          <MissionStatusCard />
        </div>
      </div>
      <div>
        <RecentActivityCard />
      </div>
    </div>
  )
}
