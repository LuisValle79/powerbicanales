"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BarChart3, Map, Users, TrendingUp, AlertTriangle, Home, Shield } from "lucide-react"

const navItems = [
  {
    title: "Resumen",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Análisis de Crímenes",
    href: "/dashboard/crimenes",
    icon: AlertTriangle,
  },
  {
    title: "Por Departamento",
    href: "/dashboard/departamentos",
    icon: Map,
  },
  {
    title: "Percepción Ciudadana",
    href: "/dashboard/percepcion",
    icon: Users,
  },
  {
    title: "Tipos de Delitos",
    href: "/dashboard/tipos-delitos",
    icon: BarChart3,
  },
  {
    title: "Correlaciones",
    href: "/dashboard/correlaciones",
    icon: TrendingUp,
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <Shield className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-lg font-bold text-foreground">Valle Grande</h1>
          <p className="text-xs text-muted-foreground">Seguridad Ciudadana</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-lg bg-secondary p-4">
          <p className="text-xs font-medium text-foreground">Instituto Valle Grande</p>
          <p className="mt-1 text-xs text-muted-foreground">Proyecto de Inteligencia de Negocios - Ciclo V</p>
        </div>
      </div>
    </div>
  )
}
