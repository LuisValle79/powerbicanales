"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { Map, TrendingUp, MapPin, AlertCircle } from "lucide-react"
import dynamic from "next/dynamic"
import { getCrimenesPorDepartamento } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Lazy load charts to improve performance
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
)
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
)
const XAxis = dynamic(
  () => import("recharts").then((mod) => mod.XAxis),
  { ssr: false }
)
const YAxis = dynamic(
  () => import("recharts").then((mod) => mod.YAxis),
  { ssr: false }
)
const CartesianGrid = dynamic(
  () => import("recharts").then((mod) => mod.CartesianGrid),
  { ssr: false }
)
const Tooltip = dynamic(
  () => import("recharts").then((mod) => mod.Tooltip),
  { ssr: false }
)
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
)
const RadarChart = dynamic(
  () => import("recharts").then((mod) => mod.RadarChart),
  { ssr: false }
)
const PolarGrid = dynamic(
  () => import("recharts").then((mod) => mod.PolarGrid),
  { ssr: false }
)
const PolarAngleAxis = dynamic(
  () => import("recharts").then((mod) => mod.PolarAngleAxis),
  { ssr: false }
)
const PolarRadiusAxis = dynamic(
  () => import("recharts").then((mod) => mod.PolarRadiusAxis),
  { ssr: false }
)
const Radar = dynamic(
  () => import("recharts").then((mod) => mod.Radar),
  { ssr: false }
)

export default function DepartamentosPage() {
  const { filters } = useDashboard()

  const departamentosData = getCrimenesPorDepartamento(filters)
  const topDepartamento = departamentosData[0]

  // Datos para radar chart
  const radarData = departamentosData.slice(0, 6).map((d) => ({
    departamento: d.departamento.substring(0, 8),
    tasa: d.tasa,
  }))

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Análisis por Departamento</h1>
        <p className="mt-2 text-muted-foreground">Distribución geográfica de la criminalidad en Perú</p>
      </div>

      <FilterBar />

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Departamento con Mayor Incidencia"
          value={topDepartamento.departamento}
          icon={MapPin}
          description={`${topDepartamento.total.toLocaleString()} casos`}
        />
        <KPICard
          title="Tasa Más Alta"
          value={`${topDepartamento.tasa}`}
          icon={TrendingUp}
          description="Por cada 100k habitantes"
        />
        <KPICard title="Total Departamentos" value="25" icon={Map} description="Analizados" />
        <KPICard title="Variación Promedio" value="+6.8%" change={6.8} icon={AlertCircle} trend="up" />
      </div>

      {/* Gráficas */}
      <div className="grid gap-6">
        {/* Ranking de departamentos */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Top 10 Departamentos por Incidencia Criminal</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departamentosData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                <YAxis
                  type="category"
                  dataKey="departamento"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Radar chart de tasas */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Comparativa de Tasas por 100k hab.</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis
                    dataKey="departamento"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "12px" }}
                    reversed={false}
                    scale="auto"
                  />
                  <PolarRadiusAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Radar
                    name="Tasa"
                    dataKey="tasa"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.6}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Variación porcentual */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Variación Anual por Departamento</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departamentosData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="departamento"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "10px" }}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Bar dataKey="variacion" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} name="Variación %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Tabla detallada */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Tabla Detallada por Departamento</h3>
          <div className="rounded-md border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">#</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead className="text-right">Total Casos</TableHead>
                  <TableHead className="text-right">Tasa (por 100k)</TableHead>
                  <TableHead className="text-right">Variación %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {departamentosData.map((dep, index) => (
                  <TableRow key={dep.departamento}>
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell className="font-medium">{dep.departamento}</TableCell>
                    <TableCell className="text-right">{dep.total.toLocaleString()}</TableCell>
                    <TableCell className="text-right">{dep.tasa}</TableCell>
                    <TableCell
                      className={`text-right font-medium ${dep.variacion > 0 ? "text-destructive" : "text-chart-4"}`}
                    >
                      {dep.variacion > 0 ? "+" : ""}
                      {dep.variacion}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  )
}