"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { TrendingUp, Activity, GitBranch, Zap } from "lucide-react"
import dynamic from "next/dynamic"
import { getCorrelaciones } from "@/lib/mock-data"

// Lazy load charts to improve performance
const ScatterChart = dynamic(
  () => import("recharts").then((mod) => mod.ScatterChart),
  { ssr: false }
)
const Scatter = dynamic(
  () => import("recharts").then((mod) => mod.Scatter),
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
const ZAxis = dynamic(
  () => import("recharts").then((mod) => mod.ZAxis),
  { ssr: false }
)
const Line = dynamic(
  () => import("recharts").then((mod) => mod.Line),
  { ssr: false }
)
const ComposedChart = dynamic(
  () => import("recharts").then((mod) => mod.ComposedChart),
  { ssr: false }
)
const Bar = dynamic(
  () => import("recharts").then((mod) => mod.Bar),
  { ssr: false }
)

export default function CorrelacionesPage() {
  const { filters } = useDashboard()

  const correlacionData = getCorrelaciones()

  // Datos de correlación temporal
  const correlacionTemporal = [
    { anio: "2018", inseguridad: 85.2, crimenes: 45230 },
    { anio: "2019", inseguridad: 83.7, crimenes: 48560 },
    { anio: "2020", inseguridad: 79.4, crimenes: 42180 },
    { anio: "2021", inseguridad: 76.8, crimenes: 51340 },
    { anio: "2022", inseguridad: 72.3, crimenes: 56780 },
    { anio: "2023", inseguridad: 70.8, crimenes: 59230 },
    { anio: "2024", inseguridad: 68.7, crimenes: 62450 },
  ]

  // Correlación confianza PNP vs criminalidad
  const confianzaVsCrimen = [
    { confianza: 28.4, crimenes: 45230, departamento: "LIMA 2018" },
    { confianza: 29.8, crimenes: 48560, departamento: "LIMA 2019" },
    { confianza: 31.2, crimenes: 42180, departamento: "LIMA 2020" },
    { confianza: 33.5, crimenes: 51340, departamento: "LIMA 2021" },
    { confianza: 38.7, crimenes: 56780, departamento: "LIMA 2022" },
    { confianza: 40.5, crimenes: 59230, departamento: "LIMA 2023" },
    { confianza: 42.3, crimenes: 62450, departamento: "LIMA 2024" },
  ]

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Análisis de Correlaciones</h1>
        <p className="mt-2 text-muted-foreground">
          Relaciones entre percepción ciudadana, confianza institucional y criminalidad real
        </p>
      </div>

      <FilterBar />

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Correlación Inseguridad-Crimen"
          value="0.72"
          icon={TrendingUp}
          description="Correlación positiva moderada"
        />
        <KPICard
          title="Correlación Confianza-Crimen"
          value="-0.45"
          icon={Activity}
          description="Correlación negativa moderada"
        />
        <KPICard title="R² Modelo Predictivo" value="0.68" icon={GitBranch} description="Bondad de ajuste" />
        <KPICard title="Significancia Estadística" value="p < 0.01" icon={Zap} description="Altamente significativo" />
      </div>

      {/* Gráficas */}
      <div className="grid gap-6">
        {/* Scatter plot principal */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            Correlación: Percepción de Inseguridad vs Criminalidad Real
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="Percepción Inseguridad %"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                  label={{ value: "Percepción de Inseguridad (%)", position: "insideBottom", offset: -5 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Total Crímenes"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                  label={{ value: "Total Crímenes", angle: -90, position: "insideLeft" }}
                />
                <ZAxis range={[100, 400]} />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="rounded-lg border border-border bg-popover p-3">
                          <p className="font-semibold text-foreground">{payload[0].payload.departamento}</p>
                          <p className="text-sm text-muted-foreground">Inseguridad: {payload[0].payload.x}%</p>
                          <p className="text-sm text-muted-foreground">
                            Crímenes: {payload[0].payload.y.toLocaleString()}
                          </p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Scatter name="Departamentos" data={correlacionData} fill="hsl(var(--chart-1))" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Coeficiente de correlación de Pearson: r = 0.72 (p {"<"} 0.01). Existe una correlación positiva
            moderada-fuerte entre la percepción de inseguridad y los índices delictivos reales.
          </p>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Evolución temporal de correlación */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Evolución Temporal: Percepción vs Realidad</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={correlacionTemporal}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="anio" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                  <YAxis
                    yAxisId="left"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "12px" }}
                    label={{ value: "Percepción %", angle: -90, position: "insideLeft" }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "12px" }}
                    label={{ value: "Crímenes", angle: 90, position: "insideRight" }}
                  />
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
                    yAxisId="right"
                    dataKey="crimenes"
                    fill="hsl(var(--chart-1))"
                    name="Total Crímenes"
                    opacity={0.3}
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="inseguridad"
                    stroke="hsl(var(--destructive))"
                    strokeWidth={3}
                    name="Percepción Inseguridad %"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Confianza PNP vs Criminalidad */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Confianza en PNP vs Criminalidad</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    type="number"
                    dataKey="confianza"
                    name="Confianza PNP %"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "12px" }}
                    label={{ value: "Confianza en PNP (%)", position: "insideBottom", offset: -5 }}
                  />
                  <YAxis
                    type="number"
                    dataKey="crimenes"
                    name="Total Crímenes"
                    stroke="hsl(var(--muted-foreground))"
                    style={{ fontSize: "12px" }}
                    label={{ value: "Total Crímenes", angle: -90, position: "insideLeft" }}
                  />
                  <ZAxis range={[100, 400]} />
                  <Tooltip
                    cursor={{ strokeDasharray: "3 3" }}
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                  <Scatter name="Evolución Temporal" data={confianzaVsCrimen} fill="hsl(var(--chart-4))" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Correlación negativa débil: r = -0.45. A mayor confianza en la PNP, no necesariamente disminuyen los
              crímenes reportados.
            </p>
          </Card>
        </div>

        {/* Matriz de correlación visual */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Matriz de Correlaciones entre Variables</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Variable</p>
              <div className="space-y-2">
                <div className="rounded bg-secondary p-2 text-sm font-medium">Criminalidad</div>
                <div className="rounded bg-secondary p-2 text-sm font-medium">Inseguridad</div>
                <div className="rounded bg-secondary p-2 text-sm font-medium">Confianza PNP</div>
                <div className="rounded bg-secondary p-2 text-sm font-medium">Victimización</div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-center text-muted-foreground">Criminalidad</p>
              <div className="space-y-2">
                <div className="rounded bg-chart-1 p-2 text-center text-sm font-bold text-primary-foreground">1.00</div>
                <div className="rounded bg-chart-2 p-2 text-center text-sm font-bold text-primary-foreground">0.72</div>
                <div className="rounded bg-chart-3 p-2 text-center text-sm font-bold text-primary-foreground">
                  -0.45
                </div>
                <div className="rounded bg-chart-2 p-2 text-center text-sm font-bold text-primary-foreground">0.68</div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-center text-muted-foreground">Inseguridad</p>
              <div className="space-y-2">
                <div className="rounded bg-chart-2 p-2 text-center text-sm font-bold text-primary-foreground">0.72</div>
                <div className="rounded bg-chart-1 p-2 text-center text-sm font-bold text-primary-foreground">1.00</div>
                <div className="rounded bg-chart-3 p-2 text-center text-sm font-bold text-primary-foreground">
                  -0.52
                </div>
                <div className="rounded bg-chart-2 p-2 text-center text-sm font-bold text-primary-foreground">0.79</div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-center text-muted-foreground">Confianza PNP</p>
              <div className="space-y-2">
                <div className="rounded bg-chart-3 p-2 text-center text-sm font-bold text-primary-foreground">
                  -0.45
                </div>
                <div className="rounded bg-chart-3 p-2 text-center text-sm font-bold text-primary-foreground">
                  -0.52
                </div>
                <div className="rounded bg-chart-1 p-2 text-center text-sm font-bold text-primary-foreground">1.00</div>
                <div className="rounded bg-chart-3 p-2 text-center text-sm font-bold text-primary-foreground">
                  -0.38
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-chart-1"></div>
              <span>Correlación fuerte (|r| {">"} 0.7)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-chart-2"></div>
              <span>
                Correlación moderada (0.4 {"<"} |r| {"<"} 0.7)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded bg-chart-3"></div>
              <span>Correlación débil (|r| {"<"} 0.4)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}