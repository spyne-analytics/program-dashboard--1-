import { ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Task } from "@/lib/types"

interface TaskRowProps {
  task: Task
  columnWidths: {
    tasks: number
    team: number
    priority: number
    owner: number
    status: number
    eta: number
    completionDate: number
    links: number
    notes: number
  }
}

const getTeamColor = (team: string) => {
  const colors: Record<string, { bg: string; text: string }> = {
    CS: { bg: "bg-orange-100", text: "text-orange-700" },
    Marketing: { bg: "bg-purple-100", text: "text-purple-700" },
    Engineering: { bg: "bg-blue-100", text: "text-blue-700" },
    Product: { bg: "bg-green-100", text: "text-green-700" },
  }
  return colors[team] || { bg: "bg-gray-100", text: "text-gray-700" }
}

const getOwnerColor = (owner: string) => {
  const colors: Record<string, string> = {
    "Kartik Gupta": "text-blue-600",
    "Arun Sarmal": "text-teal-600",
    "Sarah Chen": "text-purple-600",
    "Mike Johnson": "text-indigo-600",
    "Emily Rodriguez": "text-pink-600",
    "David Kim": "text-cyan-600",
    "Lisa Wang": "text-emerald-600",
    "Alex Thompson": "text-violet-600",
    "Rachel Green": "text-fuchsia-600",
    "Tom Anderson": "text-sky-600",
  }
  return colors[owner] || "text-gray-700"
}

const getStatusStyle = (status: string) => {
  const styles: Record<string, { bg: string; text: string }> = {
    "In Progress": { bg: "bg-yellow-100", text: "text-yellow-700" },
    Complete: { bg: "bg-green-100", text: "text-green-700" },
    Completed: { bg: "bg-green-100", text: "text-green-700" },
    Blocked: { bg: "bg-red-100", text: "text-red-700" },
    "On Hold": { bg: "bg-amber-100", text: "text-amber-700" },
    "Not Started": { bg: "bg-sky-100", text: "text-sky-700" },
    "To be started": { bg: "bg-sky-100", text: "text-sky-700" },
  }
  return styles[status] || { bg: "bg-gray-100", text: "text-gray-700" }
}

const getPriorityStyle = (priority: string) => {
  const styles: Record<string, { bg: string; text: string }> = {
    P0: { bg: "bg-red-100", text: "text-red-700" },
    P1: { bg: "bg-orange-100", text: "text-orange-700" },
    P2: { bg: "bg-blue-100", text: "text-blue-700" },
  }
  return styles[priority] || { bg: "bg-gray-100", text: "text-gray-700" }
}

export function TaskRow({ task, columnWidths }: TaskRowProps) {
  const teamColor = getTeamColor(task.team)
  const ownerColor = getOwnerColor(task.owner)
  const statusStyle = getStatusStyle(task.status)
  const priorityStyle = getPriorityStyle(task.priority)

  return (
    <tr className="transition-colors hover:bg-muted/20">
      <td className="px-6 py-4" style={{ width: columnWidths.tasks }}>
        <div className="overflow-hidden">
          <p className="text-sm text-card-foreground">{task.name}</p>
        </div>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.team }}>
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
            teamColor.bg,
            teamColor.text,
          )}
        >
          {task.team}
        </span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.priority }}>
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold",
            priorityStyle.bg,
            priorityStyle.text,
          )}
        >
          {task.priority}
        </span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.owner }}>
        <span className={cn("text-sm font-medium", ownerColor)}>{task.owner}</span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.status }}>
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold whitespace-nowrap border",
            statusStyle.bg,
            statusStyle.text,
            "border-current/20"
          )}
        >
          {task.status}
        </span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.eta }}>
        <span className="text-sm text-muted-foreground">{task.eta || "-"}</span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.completionDate }}>
        <span className="text-sm text-muted-foreground">{task.completionDate || "-"}</span>
      </td>
      <td className="px-4 py-4" style={{ width: columnWidths.links }}>
        {task.documentLinks ? (
          <a
            href={task.documentLinks}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-primary hover:text-primary/80"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <span className="text-sm text-muted-foreground">-</span>
        )}
      </td>
      <td className="px-6 py-4" style={{ width: columnWidths.notes }}>
        <div className="overflow-hidden">
          <p className="truncate text-sm text-muted-foreground">{task.notes || "-"}</p>
        </div>
      </td>
    </tr>
  )
}
