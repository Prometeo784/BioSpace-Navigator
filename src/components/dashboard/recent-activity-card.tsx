/**
 * @fileOverview A card component displaying a table of recent activities.
 * This component shows the latest analyses, queries, and simulations performed in the application.
 *
 * @module components/dashboard/recent-activity-card
 *
 * @component RecentActivityCard
 * @description Renders a card with a table of recent user or system activities.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The rendered card with the recent activity table.
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

/**
 * @const {object[]} activities - Sample data for recent activities.
 * @property {string} id - The unique ID of the activity.
 * @property {string} type - The type of activity.
 * @property {string} status - The status of the activity (e.g., 'Completed', 'Running').
 * @property {string} date - A human-readable string representing when the activity occurred.
 */
const activities = [
  { id: "ANL-001", type: "Interaction Inference", status: "Completed", date: "2 hours ago" },
  { id: "QRY-045", type: "Knowledge Query", status: "Completed", date: "5 hours ago" },
  { id: "SIM-089", type: "Gene Simulation", status: "Running", date: "1 day ago" },
  { id: "ANL-000", type: "Interaction Inference", status: "Failed", date: "2 days ago" },
]

/**
 * @const {object} statusVariant - A mapping from activity status to badge variant.
 * This determines the color of the status badge.
 */
const statusVariant: { [key: string]: "default" | "secondary" | "destructive" } = {
  'Completed': 'default',
  'Running': 'secondary',
  'Failed': 'destructive'
}

/**
 * The main component for displaying recent activity.
 * It shows a table of recent analyses and queries with their statuses.
 * @returns {React.ReactElement} The rendered card with the recent activity table.
 */
export default function RecentActivityCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Recent Activity</CardTitle>
        <CardDescription>Overview of the latest analyses and queries.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Analysis ID</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell className="font-medium font-code">{activity.id}</TableCell>
                <TableCell>{activity.type}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[activity.status] || 'default'}>{activity.status}</Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{activity.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
