import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Share2 } from "lucide-react"

const Node = ({ top, left, label }: { top: string, left: string, label: string }) => (
  <div className="absolute flex flex-col items-center" style={{ top, left, transform: 'translate(-50%, -50%)' }}>
    <div className="w-4 h-4 rounded-full bg-primary z-10"></div>
    <span className="text-xs mt-2 text-muted-foreground">{label}</span>
  </div>
);

const Edge = ({ x1, y1, x2, y2 }: { x1: string, y1: string, x2: string, y2: string }) => (
  <svg className="absolute top-0 left-0 w-full h-full" style={{ pointerEvents: 'none' }}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-border" strokeWidth="2" />
  </svg>
);


export function GraphExplorerView() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Share2 className="text-primary"/>
          Knowledge Graph Explorer
        </CardTitle>
        <CardDescription>
          Visualize relationships between biological entities. This is a placeholder for a Cytoscape.js or D3.js integration.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full h-[60vh] rounded-lg bg-card-foreground/5 relative overflow-hidden">
          <Edge x1="25%" y1="25%" x2="50%" y2="50%" />
          <Edge x1="50%" y1="50%" x2="40%" y2="80%" />
          <Edge x1="50%" y1="50%" x2="75%" y2="40%" />
          <Edge x1="25%" y1="25%" x2="40%" y2="80%" />

          <Node top="25%" left="25%" label="Gene-A" />
          <Node top="50%" left="50%" label="Protein-X" />
          <Node top="80%" left="40%" label="Metabolite-Y" />
          <Node top="40%" left="75%" label="Pathway-Z" />
          <Node top="20%" left="60%" label="Gene-B" />
        </div>
      </CardContent>
    </Card>
  )
}
