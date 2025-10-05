"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { Users, Shield, AlertTriangle, TrendingDown } from "lucide-react"
import dynamic from "next/dynamic"
import { getPercepcionSeguridad } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

// Lazy load charts to improve performance
const BarChart = dynamic(
  () => import("recharts").then((mod) => mod.BarChart),
  { ssr: false }
)
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
)
const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
)
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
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
const Legend = dynamic(() => import("recharts").then((mod) => mod.Legend as any), {
  ssr: false,
})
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

export default function PercepcionPage() {
  const { filters } = useDashboard()

  const percepcionData = getPercepcionSeguridad(filters)

  // Datos para radar chart
  const radarData = percepcionData.map((d) => ({
    departamento: d.departamento.substring(0, 8),
    inseguridad: d.inseguridad,
    confianza: d.confianzaPNP,
    victimizacion: d.victimizacion,
  }))

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Percepción Ciudadana</h1>
        <p className="mt-2 text-muted-foreground">
          Análisis de indicadores de percepción de seguridad y confianza institucional
        </p>
      </div>

      <FilterBar />

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Percepción de Inseguridad"
          value="68.7%"
          change={-2.1}
          icon={AlertTriangle}
          trend="down"
          description="Nacional promedio"
        />
        <KPICard title="Confianza en PNP" value="42.3%" change={1.8} icon={Shield} description="Nacional promedio" />
        <KPICard
          title="Tasa de Victimización"
          value="35.4%"
          change={-1.5}
          icon={Users}
          trend="down"
          description="Últimos 12 meses"
        />
        <KPICard
          title="Mejora en Confianza"
          value="+1.8%"
          change={1.8}
          icon={TrendingDown}
          description="vs año anterior"
        />
      </div>

      {/* Gráficas */}
      <div className="grid gap-6">
        {/* Comparativa de indicadores */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Indicadores de Percepción por Departamento</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={percepcionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="departamento" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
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
                <Bar
                  dataKey="inseguridad"
                  fill="hsl(var(--destructive))"
                  name="Percepción Inseguridad %"
                  radius={[4, 4, 0, 0]}
                />
                <Bar dataKey="confianzaPNP" fill="hsl(var(--chart-4))" name="Confianza PNP %" radius={[4, 4, 0, 0]} />
                <Bar dataKey="victimizacion" fill="hsl(var(--chart-2))" name="Victimización %" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Radar chart multidimensional */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Análisis Multidimensional</h3>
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
                    name="Inseguridad"
                    dataKey="inseguridad"
                    stroke="hsl(var(--destructive))"
                    fill="hsl(var(--destructive))"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="Confianza PNP"
                    dataKey="confianza"
                    stroke="hsl(var(--chart-4))"
                    fill="hsl(var(--chart-4))"
                    fillOpacity={0.3}
                  />
                  <Legend />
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

          {/* Indicadores detallados */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Indicadores Detallados - Lima</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Percepción de Inseguridad</span>
                  <span className="text-sm font-bold text-destructive">78.5%</span>
                </div>
                <Progress value={78.5} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Porcentaje de ciudadanos que se sienten inseguros al caminar solos de noche
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Confianza en PNP</span>
                  <span className="text-sm font-bold text-chart-4">32.4%</span>
                </div>
                <Progress value={32.4} className="h-2" />
                <p className="text-xs text-muted-foreground">Nivel de confianza en la Policía Nacional del Perú</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Tasa de Victimización</span>
                  <span className="text-sm font-bold text-chart-2">42.3%</span>
                </div>
                <Progress value={42.3} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Porcentaje de ciudadanos víctimas de algún delito en los últimos 12 meses
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Denuncia de Delitos</span>
                  <span className="text-sm font-bold text-primary">28.7%</span>
                </div>
                <Progress value={28.7} className="h-2" />
                <p className="text-xs text-muted-foreground">Porcentaje de delitos que son denunciados formalmente</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Evolución temporal de percepción */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Evolución Temporal de Indicadores (2018-2024)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={[
                  { anio: "2018", inseguridad: 85.2, confianza: 28.4, victimizacion: 45.6 },
                  { anio: "2019", inseguridad: 83.7, confianza: 29.8, victimizacion: 43.2 },
                  { anio: "2020", inseguridad: 79.4, confianza: 31.2, victimizacion: 38.9 },
                  { anio: "2021", inseguridad: 76.8, confianza: 33.5, victimizacion: 40.1 },
                  { anio: "2022", inseguridad: 72.3, confianza: 38.7, victimizacion: 37.8 },
                  { anio: "2023", inseguridad: 70.8, confianza: 40.5, victimizacion: 36.9 },
                  { anio: "2024", inseguridad: 68.7, confianza: 42.3, victimizacion: 35.4 },
                ]}
              >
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
                <Line
                  type="monotone"
                  dataKey="inseguridad"
                  stroke="hsl(var(--destructive))"
                  strokeWidth={2}
                  name="Percepción Inseguridad %"
                />
                <Line
                  type="monotone"
                  dataKey="confianza"
                  stroke="hsl(var(--chart-4))"
                  strokeWidth={2}
                  name="Confianza PNP %"
                />
                <Line
                  type="monotone"
                  dataKey="victimizacion"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  name="Victimización %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}