"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface DashboardFilters {
  departamento: string
  anio: string
  mes: string
  tipoDelito: string
}

interface DashboardContextType {
  filters: DashboardFilters
  updateFilter: (key: keyof DashboardFilters, value: string) => void
  resetFilters: () => void
}

const defaultFilters: DashboardFilters = {
  departamento: "TODOS",
  anio: "TODOS",
  mes: "TODOS",
  tipoDelito: "TODOS",
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<DashboardFilters>(defaultFilters)

  const updateFilter = (key: keyof DashboardFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters(defaultFilters)
  }

  return (
    <DashboardContext.Provider value={{ filters, updateFilter, resetFilters }}>{children}</DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error("useDashboard debe usarse dentro de DashboardProvider")
  }
  return context
}
