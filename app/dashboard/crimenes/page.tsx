"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { AlertTriangle, TrendingUp, Calendar, BarChart3 } from "lucide-react"
import dynamic from "next/dynamic"
import { getCrimenesAnuales, getCrimenesMensuales } from "@/lib/mock-data"

// Lazy load charts to improve performance
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
  { ssr: false }
)
const AreaChart = dynamic(
  () => import("recharts").then((mod) => mod.AreaChart),
  { ssr: false }
)
const Area = dynamic(
  () => import("recharts").then((mod) => mod.Area),
  { ssr: false }
)
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
)
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
)
const ComposedChart = dynamic(
  () => import("recharts").then((mod) => mod.ComposedChart),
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
const Legend = dynamic(
  () => import("recharts").then((mod) => mod.Legend),
  { ssr: false }
) as any
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
)

export default function CrimenesPage() {
  const { filters } = useDashboard()

  const crimenesAnuales = getCrimenesAnuales(filters)
  const crimenesMensuales = getCrimenesMensuales(filters)

  const totalActual = crimenesAnuales[crimenesAnuales.length - 1]?.total || 0
  const totalAnterior = crimenesAnuales[crimenesAnuales.length - 2]?.total || 0
  const variacion = (((totalActual - totalAnterior) / totalAnterior) * 100).toFixed(1)

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Análisis Temporal de Crímenes</h1>
        <p className="mt-2 text-muted-foreground">Evolución y tendencias de la criminalidad en el tiempo</p>
      </div>

      <FilterBar />

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total 2024"
          value={totalActual.toLocaleString()}
          change={Number.parseFloat(variacion)}
          icon={AlertTriangle}
          trend="up"
        />
        <KPICard
          title="Promedio Mensual"
          value={(totalActual / 12).toFixed(0)}
          icon={Calendar}
          description="Incidentes por mes"
        />
        <KPICard title="Mes con Mayor Incidencia" value="Diciembre" icon={TrendingUp} description="5,890 casos" />
        <KPICard
          title="Crecimiento Anual"
          value={`${variacion}%`}
          change={Number.parseFloat(variacion)}
          icon={BarChart3}
          trend="up"
        />
      </div>

      {/* Gráficas detalladas */}
      <div className="grid gap-6">
        {/* Evolución anual con múltiples series */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Evolución Anual por Tipo de Delito</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimenesAnuales}>
                <defs>
                  <linearGradient id="colorRobo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorHurto" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorViolencia" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="anio" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="robo"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  fill="url(#colorRobo)"
                  name="Robo"
                />
                <Area
                  type="monotone"
                  dataKey="hurto"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  fill="url(#colorHurto)"
                  name="Hurto"
                />
                <Area
                  type="monotone"
                  dataKey="violencia"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  fill="url(#colorViolencia)"
                  name="Violencia Familiar"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Análisis mensual detallado */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Análisis Mensual 2024</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={crimenesMensuales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="robo" fill="hsl(var(--chart-1))" name="Robo" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="hurto" fill="hsl(var(--chart-2))" name="Hurto" radius={[4, 4, 0, 0]} />
                  <Line type="monotone" dataKey="total" stroke="hsl(var(--chart-5))" strokeWidth={3} name="Total" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Comparativa año a año */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Comparativa Interanual</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={crimenesAnuales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="anio" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="total" fill="hsl(var(--chart-1))" name="Total Crímenes" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}