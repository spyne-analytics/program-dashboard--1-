export interface Task {
  id: string
  name: string
  team: string
  priority: "P0" | "P1" | "P2"
  owner: string
  status: "In Progress" | "Complete" | "Blocked" | "Not Started" | "On Hold" | "To be started"
  eta: string
  completionDate: string
  documentLinks: string
  notes: string
}

export interface Program {
  id: string
  name: string
  programOwner: string
  tasks: Task[]
}

export interface SortConfig {
  column: string
  direction: 'asc' | 'desc' | 'none'
}

export interface GoogleSheetsRow {
  Program: string
  Tasks: string
  Team: string
  Priority: string
  'Program Owner': string
  'Task Owner': string
  Status: string
  ETA: string
  'Completion date': string
  'Document Links': string
  Notes: string
}
