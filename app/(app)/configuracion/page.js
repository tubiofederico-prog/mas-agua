"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, useToast, Toggle, Avatar } from "@/components/ui";
import { company, products, zones, users, cop } from "@/lib/data";
import {
  Building2, Users, Package, DollarSign, Map, CreditCard, Plug, Bell,
  Factory, Truck, Settings, ChevronRight, Save, Shield,
} from "lucide-react";

const sections = [
  { id: "empresa", label: "Datos de empresa", icon: Building2 },
  { id: "usuarios", label: "Usuarios y roles", icon: Users },
  { id: "productos", label: "Productos y precios", icon: Package },
  { id: "zonas", label: "Zonas", icon: Map },
  { id: "pagos", label: "Métodos de pago", icon: CreditCard },
  { id: "capacidad", label: "Capacidad productiva", icon: Factory },
  { id: "integraciones", label: "Integraciones", icon: Plug },
  { id: "notificaciones", label: "Notificaciones", icon: Bell },
];

const roles = ["Administrador", "Gerencia", "Producción", "Repartidor", "Ventas", "Contabilidad"];

export default function Configuracion() {
  const toast = useToast();
  const [active, setActive] = useState("empresa");

  return (
    <>
      <PageHead title="Configuración" subtitle="Ajustes generales de la plataforma Más Agua" />
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-4">
        <Card className="p-2 h-fit">
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${active === s.id ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-ink-50"}`}>
              <s.icon className={`h-4 w-4 ${active === s.id ? "text-brand-600" : "text-ink-400"}`} /><span className="flex-1 text-left">{s.label}</span><ChevronRight className="h-3.5 w-3.5 text-ink-300" />
            </button>
          ))}
        </Card>

        <div>
          {active === "empresa" && (
            <Card className="p-6">
              <h3 className="font-bold text-ink-900 mb-4">Datos de la empresa</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label">Razón social</label><input className="input" defaultValue="Más Agua S.A.S" /></div>
                <div><label className="label">NIT</label><input className="input" defaultValue={company.nit} /></div>
                <div><label className="label">Ciudad</label><input className="input" defaultValue={company.city} /></div>
                <div><label className="label">Teléfono</label><input className="input" defaultValue={company.phone} /></div>
                <div className="sm:col-span-2"><label className="label">Dirección de la planta</label><input className="input" defaultValue="Cll 60 #5-120, Zona Industrial, Ibagué" /></div>
              </div>
              <button onClick={() => toast("Datos guardados")} className="btn-primary mt-5"><Save className="h-4 w-4" /> Guardar cambios</button>
            </Card>
          )}

          {active === "usuarios" && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-ink-900">Usuarios y roles</h3><Link href="/configuracion/usuarios" className="btn-primary btn-sm">Gestionar usuarios</Link></div>
              <div className="space-y-2">
                {users.slice(0, 4).map((u) => (
                  <div key={u.id} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100">
                    <Avatar name={u.name} tone="brand" size="sm" />
                    <div className="flex-1"><p className="text-sm font-semibold text-ink-800">{u.name}</p><p className="text-xs text-ink-400">{u.email}</p></div>
                    <Badge tone="brand">{u.role}</Badge><Badge tone={u.status === "Activo" ? "success" : "ink"} dot>{u.status}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-5"><p className="text-xs font-bold uppercase text-ink-400 mb-2 flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Roles disponibles</p><div className="flex flex-wrap gap-2">{roles.map((r) => <Badge key={r} tone="ink">{r}</Badge>)}</div></div>
            </Card>
          )}

          {active === "productos" && (
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-ink-900">Productos y precios</h3><Link href="/configuracion/catalogo" className="btn-primary btn-sm">Catálogo completo</Link></div>
              <div className="overflow-x-auto"><table className="w-full">
                <thead><tr><th className="th">Producto</th><th className="th">SKU</th><th className="th">Precio</th><th className="th">Peso</th><th className="th">Stock</th></tr></thead>
                <tbody className="divide-y divide-ink-50">{products.map((p) => <tr key={p.id} className="row-hover"><td className="td"><span className="flex items-center gap-2"><span className="text-lg">{p.emoji}</span>{p.name}</span></td><td className="td text-ink-500">{p.sku}</td><td className="td font-semibold">{cop(p.price)}</td><td className="td">{p.weightKg} kg</td><td className="td">{p.stock}</td></tr>)}</tbody>
              </table></div>
            </Card>
          )}

          {active === "zonas" && (
            <Card className="p-6"><h3 className="font-bold text-ink-900 mb-4">Zonas de cobertura</h3>
              <div className="grid sm:grid-cols-2 gap-3">{zones.map((z) => <div key={z.id} className="flex items-center justify-between p-3 rounded-xl border border-ink-100"><div className="flex items-center gap-2"><Map className="h-4 w-4 text-brand-500" /><span className="font-medium text-ink-800 text-sm">{z.name}</span></div><span className="text-xs text-ink-400">{z.clients} clientes</span></div>)}</div>
              <Link href="/zonas" className="btn-soft btn-sm mt-4">Administrar zonas</Link>
            </Card>
          )}

          {active === "pagos" && (
            <Card className="p-6"><h3 className="font-bold text-ink-900 mb-4">Métodos de pago</h3>
              <div className="space-y-2">{[["Efectivo", true], ["Transferencia bancaria", true], ["Link de pago (Wompi)", true], ["Datáfono", true], ["Pasarela online (PSE)", false]].map(([m, on]) => <div key={m} className="flex items-center justify-between p-3 rounded-xl border border-ink-100"><span className="text-sm font-medium text-ink-700 flex items-center gap-2"><CreditCard className="h-4 w-4 text-ink-400" /> {m}</span><Toggle checked={on} onChange={() => toast(`${m} actualizado`)} /></div>)}</div>
            </Card>
          )}

          {active === "capacidad" && (
            <Card className="p-6"><h3 className="font-bold text-ink-900 mb-4">Capacidad productiva y vehículos</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="label">Capacidad diaria total (u)</label><input type="number" className="input" defaultValue={1880} /></div>
                <div><label className="label">Turnos por día</label><input type="number" className="input" defaultValue={2} /></div>
              </div>
              <p className="text-xs font-bold uppercase text-ink-400 mt-5 mb-2 flex items-center gap-1"><Truck className="h-3.5 w-3.5" /> Capacidad de vehículos</p>
              <div className="space-y-2">{[["Camión NPR", "1.200 kg"], ["Camioneta Luv", "700 kg"], ["Moto carro NKR", "400 kg"]].map(([v, c]) => <div key={v} className="flex items-center justify-between p-3 rounded-xl border border-ink-100"><span className="text-sm font-medium text-ink-700">{v}</span><span className="text-sm text-ink-500">{c}</span></div>)}</div>
              <button onClick={() => toast("Capacidad guardada")} className="btn-primary mt-5"><Save className="h-4 w-4" /> Guardar</button>
            </Card>
          )}

          {active === "integraciones" && (
            <Card className="p-6"><h3 className="font-bold text-ink-900 mb-4">Integraciones</h3>
              <div className="space-y-2">{[["Alegra", "Facturación electrónica", true, "success"], ["WhatsApp Business API", "Mensajería y bot", true, "success"], ["Wompi", "Pasarela de pagos", true, "success"], ["Google Maps", "Rutas y geolocalización", true, "success"], ["Siigo", "Contabilidad", false, "ink"]].map(([n, d, on, tone]) => <div key={n} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100"><div className="h-9 w-9 rounded-lg bg-ink-50 flex items-center justify-center"><Plug className="h-4 w-4 text-ink-500" /></div><div className="flex-1"><p className="text-sm font-semibold text-ink-800">{n}</p><p className="text-xs text-ink-400">{d}</p></div><Badge tone={tone} dot>{on ? "Conectado" : "Inactivo"}</Badge></div>)}</div>
            </Card>
          )}

          {active === "notificaciones" && (
            <Card className="p-6"><h3 className="font-bold text-ink-900 mb-4">Notificaciones</h3>
              <div className="space-y-2">{[["Pedido nuevo", true], ["Stock crítico", true], ["Ruta retrasada", true], ["Pago pendiente", true], ["Cliente sin ubicación", false], ["Producción insuficiente", true]].map(([n, on]) => <div key={n} className="flex items-center justify-between p-3 rounded-xl border border-ink-100"><span className="text-sm font-medium text-ink-700 flex items-center gap-2"><Bell className="h-4 w-4 text-ink-400" /> {n}</span><Toggle checked={on} onChange={() => toast(`Notificación "${n}" actualizada`)} /></div>)}</div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
