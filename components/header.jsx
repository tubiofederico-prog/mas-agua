"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Badge } from "./ui";
import { notifications } from "@/lib/data";
import {
  Menu, Search, Bell, Plus, ChevronDown, LogOut, User, Settings,
  Command, ArrowRight, Sparkles,
} from "lucide-react";

const crumbMap = {
  dashboard: "Dashboard", clientes: "Clientes", zonas: "Zonas", pedidos: "Pedidos",
  whatsapp: "WhatsApp IA", portal: "Portal Cliente", rutas: "Rutas", repartidor: "Repartidores",
  produccion: "Producción", inventario: "Inventario", pagos: "Pagos", facturacion: "Facturación",
  automatizaciones: "Automatizaciones", asistente: "Asistente IA", reportes: "Reportes",
  configuracion: "Configuración", demo: "Demo Ejecutivo", alertas: "Alertas de reposición",
  usuarios: "Usuarios", catalogo: "Catálogo", nuevo: "Nuevo",
};

const quickLinks = [
  { label: "Nuevo pedido", href: "/pedidos?new=1" },
  { label: "Crear ruta", href: "/rutas?new=1" },
  { label: "Ver inventario", href: "/inventario" },
  { label: "Clientes en riesgo", href: "/clientes" },
  { label: "Asistente IA", href: "/asistente" },
];

export function Header({ onMenu }) {
  const path = usePathname();
  const router = useRouter();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const segs = path.split("/").filter(Boolean);

  const toneBg = { brand: "bg-brand-500", danger: "bg-danger-500", warn: "bg-warn-500", aqua: "bg-aqua-500", ink: "bg-ink-400" };

  return (
    <header className="sticky top-0 z-30 h-16 glass border-b border-ink-100 flex items-center gap-3 px-4 lg:px-6">
      <button onClick={onMenu} className="lg:hidden h-9 w-9 rounded-lg flex items-center justify-center text-ink-500 hover:bg-ink-100">
        <Menu className="h-5 w-5" />
      </button>

      {/* breadcrumbs */}
      <nav className="hidden md:flex items-center gap-1.5 text-sm">
        <Link href="/dashboard" className="text-ink-400 hover:text-ink-700 font-medium">Más Agua</Link>
        {segs.map((s, i) => (
          <span key={i} className="flex items-center gap-1.5">
            <span className="text-ink-300">/</span>
            <span className={i === segs.length - 1 ? "text-ink-900 font-semibold" : "text-ink-400"}>{crumbMap[s] || s}</span>
          </span>
        ))}
      </nav>

      <div className="flex-1" />

      {/* global search */}
      <button onClick={() => setShowSearch(true)}
        className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-xl border border-ink-200 bg-white/70 text-ink-400 hover:border-ink-300 transition w-64">
        <Search className="h-4 w-4" />
        <span className="text-sm flex-1 text-left">Buscar...</span>
        <kbd className="text-[10px] font-semibold bg-ink-100 text-ink-500 px-1.5 py-0.5 rounded flex items-center gap-0.5"><Command className="h-2.5 w-2.5" />K</kbd>
      </button>

      <Link href="/pedidos?new=1" className="btn-primary btn-sm !px-3 !py-2 hidden sm:inline-flex">
        <Plus className="h-4 w-4" /> Nuevo pedido
      </Link>

      {/* notifications */}
      <div className="relative">
        <button onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
          className="relative h-9 w-9 rounded-xl flex items-center justify-center text-ink-500 hover:bg-ink-100 transition">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-white" />
        </button>
        {showNotif && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowNotif(false)} />
            <div className="absolute right-0 mt-2 w-80 card shadow-lift z-50 animate-scale-in overflow-hidden">
              <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
                <p className="font-bold text-ink-900 text-sm">Notificaciones</p>
                <Badge tone="danger">{notifications.length} nuevas</Badge>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((n) => (
                  <Link key={n.id} href={n.href} onClick={() => setShowNotif(false)}
                    className="flex gap-3 px-4 py-3 hover:bg-ink-50 transition border-b border-ink-50 last:border-0">
                    <span className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${toneBg[n.tone]}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink-800">{n.type}</p>
                      <p className="text-xs text-ink-500 truncate">{n.text}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[11px] text-ink-400">{n.time}</span>
                        <span className="text-[11px] font-semibold text-brand-600 flex items-center gap-0.5">{n.cta}<ArrowRight className="h-3 w-3" /></span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href="/dashboard" onClick={() => setShowNotif(false)} className="block text-center py-2.5 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition">Ver todas</Link>
            </div>
          </>
        )}
      </div>

      {/* profile */}
      <div className="relative">
        <button onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-ink-100 transition">
          <Avatar name="María Fernanda" tone="brand" size="sm" />
          <div className="hidden md:block text-left leading-tight">
            <p className="text-sm font-semibold text-ink-900">María Fernanda</p>
            <p className="text-[11px] text-ink-400">Administrador</p>
          </div>
          <ChevronDown className="h-4 w-4 text-ink-400 hidden md:block" />
        </button>
        {showProfile && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
            <div className="absolute right-0 mt-2 w-56 card shadow-lift z-50 animate-scale-in overflow-hidden py-1">
              <div className="px-4 py-3 border-b border-ink-100">
                <p className="text-sm font-bold text-ink-900">María Fernanda López</p>
                <p className="text-xs text-ink-400">maria@masagua.co</p>
              </div>
              <Link href="/configuracion" onClick={() => setShowProfile(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink-600 hover:bg-ink-50"><User className="h-4 w-4" /> Mi perfil</Link>
              <Link href="/configuracion" onClick={() => setShowProfile(false)} className="flex items-center gap-2.5 px-4 py-2 text-sm text-ink-600 hover:bg-ink-50"><Settings className="h-4 w-4" /> Configuración</Link>
              <div className="border-t border-ink-100 my-1" />
              <Link href="/" className="flex items-center gap-2.5 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50"><LogOut className="h-4 w-4" /> Cerrar sesión</Link>
            </div>
          </>
        )}
      </div>

      {/* search palette */}
      {showSearch && (
        <div className="fixed inset-0 z-[120] flex items-start justify-center pt-28 px-4" >
          <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setShowSearch(false)} />
          <div className="relative w-full max-w-xl card shadow-lift animate-scale-in overflow-hidden">
            <div className="flex items-center gap-3 px-4 border-b border-ink-100">
              <Search className="h-5 w-5 text-ink-400" />
              <input autoFocus placeholder="Buscar clientes, pedidos, productos, rutas..." className="flex-1 py-4 outline-none text-sm" />
              <kbd className="text-[10px] bg-ink-100 px-1.5 py-0.5 rounded text-ink-500">ESC</kbd>
            </div>
            <div className="p-2">
              <p className="px-2 py-1.5 text-[11px] font-bold uppercase text-ink-400">Accesos rápidos</p>
              {quickLinks.map((q) => (
                <button key={q.label} onClick={() => { router.push(q.href); setShowSearch(false); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-ink-50 text-sm text-ink-700 transition">
                  <Sparkles className="h-4 w-4 text-brand-500" />
                  <span className="flex-1 text-left">{q.label}</span>
                  <ArrowRight className="h-4 w-4 text-ink-300" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
