"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { ChevronDown, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { TaskRow } from "./task-row"
import type { Program, Task, SortConfig } from "@/lib/types"

interface ProgramCardProps {
  program: Program
}

function getOwnerColor(owner: string) {
  const colors = {
    "Kartik Gupta": "text-blue-600",
    "Arun Sarmal": "text-teal-600",
    "Sarah Chen": "text-purple-600",
    "Mike Johnson": "text-indigo-600",
    "Emily Rodriguez": "text-pink-600",
    "David Kim": "text-emerald-600",
    "Lisa Wang": "text-orange-600",
    "Alex Thompson": "text-cyan-600",
    "Rachel Green": "text-violet-600",
    "Tom Anderson": "text-rose-600",
  }
  return colors[owner as keyof typeof colors] || "text-blue-600"
}

function StatusSummary({ program }: { program: Program }) {
  const statusCounts = {
    "To Pick": program.tasks.filter((t) => t.status === "Not Started" || t.status === "To be started").length,
    "In Progress": program.tasks.filter((t) => t.status === "In Progress").length,
    "On Hold": program.tasks.filter((t) => t.status === "On Hold").length,
    Completed: program.tasks.filter((t) => t.status === "Complete").length,
  }

  return (
    <div className="flex items-center gap-6 text-xs">
      <div className="flex items-center gap-2">
        <span className="font-semibold uppercase tracking-wide text-sky-600">To Pick</span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700 border border-sky-200">
          {statusCounts["To Pick"]}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold uppercase tracking-wide text-yellow-600">In Progress</span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-100 text-sm font-bold text-yellow-700 border border-yellow-200">
          {statusCounts["In Progress"]}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold uppercase tracking-wide text-amber-600">On Hold</span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700 border border-amber-200">
          {statusCounts["On Hold"]}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-semibold uppercase tracking-wide text-green-600">Completed</span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700 border border-green-200">
          {statusCounts["Completed"]}
        </div>
      </div>
    </div>
  )
}

function getSortIcon(direction: 'asc' | 'desc' | 'none') {
  switch (direction) {
    case 'asc':
      return <ArrowUp className="h-3 w-3" />
    case 'desc':
      return <ArrowDown className="h-3 w-3" />
    default:
      return <ArrowUpDown className="h-3 w-3" />
  }
}

function sortTasks(tasks: Task[], sortConfig: SortConfig): Task[] {
  if (sortConfig.direction === 'none') {
    // Default sort by priority first, then by status
    const priorityOrder = {
      P0: 0,
      P1: 1,
      P2: 2,
    }
    
    const statusOrder = {
      Complete: 0,
      "In Progress": 1,
      "On Hold": 2,
      "Not Started": 3,
      "To be started": 3,
      Blocked: 4,
    }
    
    return [...tasks].sort((a, b) => {
      // First sort by priority
      const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
      if (priorityDiff !== 0) return priorityDiff
      
      // Then sort by status within the same priority
      return statusOrder[a.status] - statusOrder[b.status]
    })
  }

  return [...tasks].sort((a, b) => {
    let aValue: any = a[sortConfig.column as keyof Task]
    let bValue: any = b[sortConfig.column as keyof Task]

    // Handle date sorting
    if (sortConfig.column === 'eta' || sortConfig.column === 'completionDate') {
      aValue = aValue ? new Date(aValue) : new Date(0)
      bValue = bValue ? new Date(bValue) : new Date(0)
    }

    // Handle string sorting
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1
    return 0
  })
}

export function ProgramCard({ program }: ProgramCardProps) {
  const [isExpanded, setIsExpanded] = useState(true)
  const [sortConfig, setSortConfig] = useState<SortConfig>({ column: '', direction: 'none' })
  const [columnWidths, setColumnWidths] = useState({
    tasks: 300,
    team: 100,
    priority: 100,
    owner: 150,
    status: 120,
    eta: 120,
    completionDate: 140,
    links: 80,
    notes: 200,
  })

  const sortedTasks = useMemo(() => sortTasks(program.tasks, sortConfig), [program.tasks, sortConfig])

  const handleSort = (column: string) => {
    setSortConfig(prev => {
      if (prev.column !== column) {
        return { column, direction: 'asc' }
      }
      if (prev.direction === 'asc') {
        return { column, direction: 'desc' }
      }
      if (prev.direction === 'desc') {
        return { column, direction: 'none' }
      }
      return { column, direction: 'asc' }
    })
  }

  const handleMouseDown = (column: keyof typeof columnWidths, e: React.MouseEvent) => {
    e.preventDefault()
    const startX = e.clientX
    const startWidth = columnWidths[column]

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const diff = moveEvent.clientX - startX
      const newWidth = Math.max(80, startWidth + diff)
      setColumnWidths((prev) => ({ ...prev, [column]: newWidth }))
    }

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 bg-gradient-to-r from-slate-50 to-gray-50"
      >
        <div className="flex items-center gap-3">
          {isExpanded ? (
            <ChevronDown className="h-5 w-5 text-emerald-600" />
          ) : (
            <ChevronRight className="h-5 w-5 text-emerald-600" />
          )}
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-slate-800 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {program.name}
            </h2>
            <span className="text-xs text-slate-400">•</span>
            <span className={`text-sm font-semibold ${getOwnerColor(program.programOwner)} bg-white/60 px-2 py-1 rounded-md`}>
              {program.programOwner}
            </span>
          </div>
        </div>
        <StatusSummary program={program} />
      </button>

      {isExpanded && (
        <div className="border-t border-border">
          <div className="overflow-x-auto">
            <table className="w-full" style={{ tableLayout: "fixed" }}>
              <thead>
                <tr className="border-b border-border bg-muted/20">
                  <th
                    className="relative px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.tasks }}
                  >
                    <button
                      onClick={() => handleSort('name')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Tasks
                      {getSortIcon(sortConfig.column === 'name' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("tasks", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.team }}
                  >
                    <button
                      onClick={() => handleSort('team')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Team
                      {getSortIcon(sortConfig.column === 'team' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("team", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.priority }}
                  >
                    <button
                      onClick={() => handleSort('priority')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Priority
                      {getSortIcon(sortConfig.column === 'priority' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("priority", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.owner }}
                  >
                    <button
                      onClick={() => handleSort('owner')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Task Owner
                      {getSortIcon(sortConfig.column === 'owner' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("owner", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.status }}
                  >
                    <button
                      onClick={() => handleSort('status')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Status
                      {getSortIcon(sortConfig.column === 'status' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("status", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.eta }}
                  >
                    <button
                      onClick={() => handleSort('eta')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      ETA
                      {getSortIcon(sortConfig.column === 'eta' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("eta", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.completionDate }}
                  >
                    <button
                      onClick={() => handleSort('completionDate')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Completion Date
                      {getSortIcon(sortConfig.column === 'completionDate' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("completionDate", e)}
                    />
                  </th>
                  <th
                    className="relative px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.links }}
                  >
                    Links
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("links", e)}
                    />
                  </th>
                  <th
                    className="relative px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground"
                    style={{ width: columnWidths.notes }}
                  >
                    <button
                      onClick={() => handleSort('notes')}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Notes
                      {getSortIcon(sortConfig.column === 'notes' ? sortConfig.direction : 'none')}
                    </button>
                    <div
                      className="absolute right-0 top-0 h-full w-1 cursor-col-resize hover:bg-primary/20"
                      onMouseDown={(e) => handleMouseDown("notes", e)}
                    />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {sortedTasks.map((task) => (
                  <TaskRow key={task.id} task={task} columnWidths={columnWidths} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
