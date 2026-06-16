"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./brand";
import {
  LayoutDashboard, Users, Map, ClipboardList, MessageCircle, Globe,
  Route, Bike, Factory, Boxes, CreditCard, FileText, Zap, Sparkles,
  BarChart3, Settings, Presentation, X, ChevronRight,
} from "lucide-react";

const nav = [
  { section: "Operación", items: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/clientes", label: "Clientes", icon: Users },
    { href: "/zonas", label: "Zonas", icon: Map },
    { href: "/pedidos", label: "Pedidos", icon: ClipboardList, badge: "8" },
    { href: "/whatsapp", label: "WhatsApp IA", icon: MessageCircle, badge: "3", tone: "success" },
    { href: "/portal", label: "Portal Cliente", icon: Globe },
  ]},
  { section: "Logística", items: [
    { href: "/rutas", label: "Rutas", icon: Route },
    { href: "/repartidor", label: "Repartidores", icon: Bike },
    { href: "/produccion", label: "Producción", icon: Factory },
    { href: "/inventario", label: "Inventario", icon: Boxes, badge: "!", tone: "danger" },
  ]},
  { section: "Finanzas", items: [
    { href: "/pagos", label: "Pagos", icon: CreditCard },
    { href: "/facturacion", label: "Facturación", icon: FileText },
  ]},
  { section: "Inteligencia", items: [
    { href: "/automatizaciones", label: "Automatizaciones", icon: Zap },
    { href: "/asistente", label: "Asistente IA", icon: Sparkles },
    { href: "/reportes", label: "Reportes", icon: BarChart3 },
  ]},
  { section: "Sistema", items: [
    { href: "/configuracion", label: "Configuración", icon: Settings },
    { href: "/demo", label: "Demo Ejecutivo", icon: Presentation, tone: "aqua" },
  ]},
];

export function Sidebar({ open, onClose }) {
  const path = usePathname();
  return (
    <>
      {open && <div className="fixed inset-0 bg-ink-950/40 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:sticky top-0 z-50 h-screen w-[252px] shrink-0 bg-white border-r border-ink-100 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-16 flex items-center justify-between px-5 border-b border-ink-100">
          <Link href="/dashboard"><Logo /></Link>
          <button onClick={onClose} className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-none">
          {nav.map((group) => (
            <div key={group.section} className="mb-5">
              <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-400">{group.section}</p>
              <div className="space-y-0.5">
                {group.items.map((it) => {
                  const active = path === it.href || path.startsWith(it.href + "/");
                  const Icon = it.icon;
                  return (
                    <Link key={it.href} href={it.href} onClick={onClose}
                      className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${active ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"}`}>
                      <Icon className={`h-[18px] w-[18px] ${active ? "text-brand-600" : "text-ink-400 group-hover:text-ink-600"}`} />
                      <span className="flex-1">{it.label}</span>
                      {it.badge && (
                        <span className={`text-[10px] font-bold h-5 min-w-5 px-1 rounded-full flex items-center justify-center ${
                          it.tone === "danger" ? "bg-danger-500 text-white" :
                          it.tone === "success" ? "bg-success-500 text-white" : "bg-brand-100 text-brand-700"}`}>
                          {it.badge}
                        </span>
                      )}
                      {active && <ChevronRight className="h-3.5 w-3.5 text-brand-400" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="p-3 border-t border-ink-100">
          <div className="rounded-xl water-gradient p-4 text-white relative overflow-hidden">
            <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-white/15" />
            <p className="text-xs font-semibold relative z-10">Plan Empresarial</p>
            <p className="text-[11px] text-white/80 mt-0.5 relative z-10">Capacidad: 940 pedidos/mes</p>
            <div className="mt-2.5 h-1.5 rounded-full bg-white/25 overflow-hidden relative z-10">
              <div className="h-full bg-white rounded-full" style={{ width: "72%" }} />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
