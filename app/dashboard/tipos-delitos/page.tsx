"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { AlertTriangle, TrendingUp, Activity, Percent } from "lucide-react"
import dynamic from "next/dynamic"
import { getTiposDelito } from "@/lib/mock-data"

// Lazy load charts to improve performance
const PieChart = dynamic(
  () => import("recharts").then((mod) => mod.PieChart),
  { ssr: false }
)
const Pie = dynamic(
  () => import("recharts").then((mod) => mod.Pie),
  { ssr: false }
)
const Cell = dynamic(
  () => import("recharts").then((mod) => mod.Cell),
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
const Legend = dynamic(
  () => import("recharts").then((mod) => mod.Legend),
  { ssr: false }
) as any
const ResponsiveContainer = dynamic(
  () => import("recharts").then((mod) => mod.ResponsiveContainer),
  { ssr: false }
)

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--destructive))",
]

export default function TiposDelitosPage() {
  const { filters } = useDashboard()

  const tiposDelito = getTiposDelito(filters)
  const delitoMasComun = tiposDelito[0]

  // Evolución por tipo de delito
  const evolucionTipos = [
    { anio: "2018", robo: 15420, hurto: 12340, violencia: 8450, estafa: 3890 },
    { anio: "2019", robo: 16780, hurto: 13120, violencia: 9230, estafa: 4120 },
    { anio: "2020", robo: 14230, hurto: 11450, violencia: 8120, estafa: 3780 },
    { anio: "2021", robo: 18450, hurto: 14230, violencia: 9780, estafa: 4450 },
    { anio: "2022", robo: 20340, hurto: 15670, violencia: 10450, estafa: 4890 },
    { anio: "2023", robo: 21780, hurto: 16340, violencia: 10890, estafa: 5120 },
    { anio: "2024", robo: 23120, hurto: 17230, violencia: 11450, estafa: 4560 },
  ]

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Análisis por Tipo de Delito</h1>
        <p className="mt-2 text-muted-foreground">Distribución y evolución de las diferentes modalidades delictivas</p>
      </div>

      <FilterBar />

      {/* KPIs */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Delito Más Común"
          value={delitoMasComun.tipo}
          icon={AlertTriangle}
          description={`${delitoMasComun.cantidad.toLocaleString()} casos`}
        />
        <KPICard
          title="Porcentaje del Total"
          value={`${delitoMasComun.porcentaje}%`}
          icon={Percent}
          description="Representa más de un tercio"
        />
        <KPICard
          title="Tipos Registrados"
          value={tiposDelito.length}
          icon={Activity}
          description="Categorías principales"
        />
        <KPICard title="Crecimiento Robo" value="+13.5%" change={13.5} icon={TrendingUp} trend="up" />
      </div>

      {/* Gráficas */}
      <div className="grid gap-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Gráfica de pastel */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Distribución por Tipo de Delito 2024</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tiposDelito}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ tipo, porcentaje }) => `${tipo}: ${porcentaje}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="cantidad"
                  >
                    {tiposDelito.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      color: "hsl(var(--foreground))",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Gráfica de barras */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Cantidad de Casos por Tipo</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tiposDelito}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="tipo"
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
                  <Bar dataKey="cantidad" radius={[8, 8, 0, 0]}>
                    {tiposDelito.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Evolución temporal por tipo */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            Evolución Temporal por Tipo de Delito (2018-2024)
          </h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evolucionTipos}>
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
                <Line type="monotone" dataKey="robo" stroke={COLORS[0]} strokeWidth={3} name="Robo" />
                <Line type="monotone" dataKey="hurto" stroke={COLORS[1]} strokeWidth={3} name="Hurto" />
                <Line type="monotone" dataKey="violencia" stroke={COLORS[2]} strokeWidth={3} name="Violencia Familiar" />
                <Line type="monotone" dataKey="estafa" stroke={COLORS[3]} strokeWidth={3} name="Estafa" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Comparativa de crecimiento */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Tasa de Crecimiento Anual por Tipo (2023-2024)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { tipo: "ROBO", crecimiento: 13.5 },
                  { tipo: "HURTO", crecimiento: 8.7 },
                  { tipo: "VIOLENCIA", crecimiento: 6.2 },
                  { tipo: "ESTAFA", crecimiento: -10.9 },
                  { tipo: "LESIONES", crecimiento: 4.3 },
                  { tipo: "OTROS", crecimiento: 2.1 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="tipo" stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                  label={{ value: "Crecimiento %", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Bar dataKey="crecimiento" radius={[8, 8, 0, 0]}>
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? "hsl(var(--chart-4))" : "hsl(var(--destructive))"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}