"use client"

import { useDashboard } from "@/lib/dashboard-context"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { KPICard } from "@/components/dashboard/kpi-card"
import { Card } from "@/components/ui/card"
import { AlertTriangle, Users, Shield, Activity } from "lucide-react"
import dynamic from "next/dynamic"
import { getCrimenesAnuales, getCrimenesMensuales, getTiposDelito } from "@/lib/mock-data"

// Lazy load charts to improve performance
const LineChart = dynamic(
  () => import("recharts").then((mod) => mod.LineChart),
  { ssr: false }
)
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
]

export default function DashboardPage() {
  const { filters } = useDashboard()

  const crimenesAnuales = getCrimenesAnuales(filters)
  const crimenesMensuales = getCrimenesMensuales(filters)
  const tiposDelito = getTiposDelito(filters)

  const totalCrimenes = crimenesAnuales[crimenesAnuales.length - 1]?.total || 0
  const variacionAnual = 5.4

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard de Seguridad Ciudadana</h1>
        <p className="mt-2 text-muted-foreground">
          Análisis integral de indicadores de seguridad en Perú - Instituto Valle Grande
        </p>
      </div>

      <FilterBar />

      {/* KPIs principales */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total de Crímenes 2024"
          value={totalCrimenes.toLocaleString()}
          change={variacionAnual}
          icon={AlertTriangle}
          trend="up"
        />
        <KPICard title="Tasa por 100k hab." value="185.4" change={3.2} icon={Activity} trend="up" />
        <KPICard title="Percepción de Inseguridad" value="68.7%" change={-2.1} icon={Users} trend="down" />
        <KPICard title="Confianza en PNP" value="42.3%" change={1.8} icon={Shield} trend="neutral" />
      </div>

      {/* Gráficas principales */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Evolución temporal */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Evolución de Crímenes por Año</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crimenesAnuales}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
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
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  fill="url(#colorTotal)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Tendencia mensual */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Tendencia Mensual 2024</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={crimenesMensuales}>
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
                <Line type="monotone" dataKey="total" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Total" />
                <Line type="monotone" dataKey="robo" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Robo" />
                <Line type="monotone" dataKey="hurto" stroke="hsl(var(--chart-3))" strokeWidth={2} name="Hurto" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Distribución por tipo */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Distribución por Tipo de Delito</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tiposDelito}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ tipo, porcentaje }) => `${tipo}: ${porcentaje}%`}
                  outerRadius={100}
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

        {/* Comparativa por categoría */}
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Comparativa por Categoría</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tiposDelito}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="tipo"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "10px" }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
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
                <Bar dataKey="cantidad" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}