"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { departamentos, anios, meses, tiposDelito } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RotateCcw } from "lucide-react"

export function FilterBar() {
  const { filters, updateFilter, resetFilters } = useDashboard()

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex-1 space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Departamento</label>
        <Select value={filters.departamento} onValueChange={(value) => updateFilter("departamento", value)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {departamentos.map((dep) => (
              <SelectItem key={dep} value={dep}>
                {dep}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Año</label>
        <Select value={filters.anio} onValueChange={(value) => updateFilter("anio", value)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {anios.map((anio) => (
              <SelectItem key={anio} value={anio}>
                {anio}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Mes</label>
        <Select value={filters.mes} onValueChange={(value) => updateFilter("mes", value)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {meses.map((mes) => (
              <SelectItem key={mes} value={mes}>
                {mes}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 space-y-1">
        <label className="text-xs font-medium text-muted-foreground">Tipo de Delito</label>
        <Select value={filters.tipoDelito} onValueChange={(value) => updateFilter("tipoDelito", value)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {tiposDelito.map((tipo) => (
              <SelectItem key={tipo} value={tipo}>
                {tipo}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" size="sm" onClick={resetFilters} className="mt-6 bg-transparent">
        <RotateCcw className="mr-2 h-4 w-4" />
        Resetear
      </Button>
    </div>
  )
}
