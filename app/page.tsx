"use client"

import { Suspense } from "react"
import { ProgramDashboard } from "@/components/program-dashboard"

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ProgramDashboard />
    </Suspense>
  )
}
