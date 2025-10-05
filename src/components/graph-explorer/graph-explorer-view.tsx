/**
 * @fileOverview A view component for exploring a knowledge graph.
 * This component provides a visual representation of biological entities and their relationships.
 *
 * @module components/graph-explorer/graph-explorer-view
 *
 * @component GraphExplorerView
 * @description Renders a card containing a mock knowledge graph. It serves as a placeholder
 * for a more advanced graph visualization library like Cytoscape.js or D3.js.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The rendered graph explorer view.
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Share2 } from "lucide-react"

/**
 * A sub-component representing a single node in the graph.
 * @param {object} props - The props for the component.
 * @param {string} props.top - The CSS `top` position of the node.
 * @param {string} props.left - The CSS `left` position of the node.
 * @param {string} props.label - The label to display for the node.
 * @returns {React.ReactElement} A single graph node.
 */
const Node = ({ top, left, label }: { top: string, left: string, label: string }) => (
  <div className="absolute flex flex-col items-center" style={{ top, left, transform: 'translate(-50%, -50%)' }}>
    <div className="w-4 h-4 rounded-full bg-primary z-10"></div>
    <span className="text-xs mt-2 text-muted-foreground">{label}</span>
  </div>
);

/**
 * A sub-component representing an edge (line) between two nodes in the graph.
 * @param {object} props - The props for the component.
 * @param {string} props.x1 - The starting x-coordinate of the edge.
 * @param {string} props.y1 - The starting y-coordinate of the edge.
 * @param {string} props.x2 - The ending x-coordinate of the edge.
 * @param {string} props.y2 - The ending y-coordinate of the edge.
 * @returns {React.ReactElement} An SVG line representing a graph edge.
 */
const Edge = ({ x1, y1, x2, y2 }: { x1: string, y1: string, x2: string, y2: string }) => (
  <svg className="absolute top-0 left-0 w-full h-full" style={{ pointerEvents: 'none' }}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-border" strokeWidth="2" />
  </svg>
);

/**
 * The main component for the Knowledge Graph Explorer view.
 * It renders a static, placeholder visualization of a biological knowledge graph.
 * @returns {React.ReactElement} The rendered graph explorer card.
 */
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
          {/* Static edges for the mock graph */}
          <Edge x1="25%" y1="25%" x2="50%" y2="50%" />
          <Edge x1="50%" y1="50%" x2="40%" y2="80%" />
          <Edge x1="50%" y1="50%" x2="75%" y2="40%" />
          <Edge x1="25%" y1="25%" x2="40%" y2="80%" />

          {/* Static nodes for the mock graph */}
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
