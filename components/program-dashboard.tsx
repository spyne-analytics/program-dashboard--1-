"use client"

import { useMemo, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ProgramCard } from "./program-card"
import type { Program } from "@/lib/types"

export function ProgramDashboard() {
  const searchParams = useSearchParams()
  const teamFilter = searchParams.get("tab")
  const [programs, setPrograms] = useState<Program[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPrograms = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('/api/programs')
      if (!response.ok) {
        throw new Error('Failed to fetch programs')
      }
      const data = await response.json()
      setPrograms(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPrograms()
  }, [])

  const filteredPrograms = useMemo(() => {
    if (!teamFilter) return programs

    const normalizedTeamFilter = teamFilter.toLowerCase().trim()
    
    return programs
      .map((program) => ({
        ...program,
        tasks: program.tasks.filter((task) => 
          task.team.toLowerCase().trim() === normalizedTeamFilter
        ),
      }))
      .filter((program) => program.tasks.length > 0)
  }, [programs, teamFilter])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        <div className="flex items-center justify-center p-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading programs...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        <div className="rounded-lg border border-destructive bg-destructive/10 p-12 text-center">
          <p className="text-destructive">Error: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl p-6 lg:p-8">
        <div className="space-y-6">
          {filteredPrograms.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <p className="text-muted-foreground">No programs found for the selected team.</p>
            </div>
          ) : (
            filteredPrograms.map((program) => <ProgramCard key={program.id} program={program} />)
          )}
        </div>
      </div>
    </div>
  )
}
