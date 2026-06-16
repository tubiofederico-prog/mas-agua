"use client";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Kpi, Badge, StatusBadge, useToast } from "@/components/ui";
import { AreaTrend, Donut } from "@/components/charts";
import { MockMap } from "@/components/map";
import {
  salesByMonth, topProducts, orders, orderStatuses, clients, routes, notifications, cop,
} from "@/lib/data";
import {
  ShoppingCart, DollarSign, Truck, Factory, AlertTriangle, Users, Route as RouteIcon,
  CreditCard, Plus, Map as MapPlus, Boxes, Send, ArrowRight, ArrowUpRight, Zap,
} from "lucide-react";

export default function Dashboard() {
  const toast = useToast();
  const pins = clients.slice(0, 6).map((c, i) => ({ lat: c.lat, lng: c.lng, tone: i % 2 ? "aqua" : "brand", label: c.name }));
  pins.push({ lat: 48, lng: 30, tone: "success", driver: true, pulse: true, label: "Andrés (en ruta)" });

  const quick = [
    { label: "Nuevo pedido", icon: Plus, href: "/pedidos?new=1", tone: "brand" },
    { label: "Crear ruta", icon: MapPlus, href: "/rutas?new=1", tone: "aqua" },
    { label: "Ver inventario", icon: Boxes, href: "/inventario", tone: "warn" },
    { label: "Campaña WhatsApp", icon: Send, href: "/whatsapp", tone: "success" },
  ];

  return (
    <>
      <PageHead
        title="Buenos días, María 👋"
        subtitle="Resumen operativo · lunes 16 de junio, 2026 · Ibagué"
        actions={<>
          <Link href="/reportes" className="btn-ghost btn-sm !px-3 !py-2">Ver reportes</Link>
          <Link href="/pedidos?new=1" className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Nuevo pedido</Link>
        </>}
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi icon={ShoppingCart} label="Pedidos del día" value="87" delta="+12%" tone="brand" sub="62 entregados · 25 en curso" />
        <Kpi icon={DollarSign} label="Ventas del mes" value={cop(61240000)} delta="+18%" tone="success" sub="Meta: $68M" />
        <Kpi icon={Truck} label="Entregas pendientes" value="25" delta="-4%" tone="aqua" sub="3 zonas activas" />
        <Kpi icon={Factory} label="Producción diaria" value="1.620 u" delta="+8%" tone="warn" sub="86% de capacidad" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        <Kpi icon={AlertTriangle} label="Stock crítico" value="3 ítems" delta="-1" tone="danger" sub="Tapas, film, PET 250" />
        <Kpi icon={Users} label="Clientes activos" value="428" delta="+9" tone="brand" sub="6 en riesgo" />
        <Kpi icon={RouteIcon} label="Rutas en curso" value="3 / 4" tone="aqua" sub="1 retrasada" />
        <Kpi icon={CreditCard} label="Pagos pendientes" value={cop(372000)} delta="-6%" tone="warn" sub="4 por validar" />
      </div>

      {/* charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-bold text-ink-900">Ventas por mes</h3>
              <p className="text-sm text-ink-500">Millones COP · últimos 12 meses</p>
            </div>
            <Badge tone="success" dot>+18% YoY</Badge>
          </div>
          <AreaTrend data={salesByMonth} dataKey="ventas" color="#1e66f0" />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-ink-900">Productos más vendidos</h3>
          <p className="text-sm text-ink-500 mb-2">Participación del mes</p>
          <Donut data={topProducts} />
          <div className="space-y-1.5 mt-2">
            {topProducts.map((p) => (
              <div key={p.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                <span className="flex-1 text-ink-600">{p.name}</span>
                <span className="font-semibold text-ink-800">{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* map + alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-bold text-ink-900">Rutas activas en tiempo real</h3>
              <p className="text-sm text-ink-500">3 repartidores en campo · 87 entregas hoy</p>
            </div>
            <Link href="/rutas" className="text-sm font-semibold text-brand-600 flex items-center gap-1">Ver rutas <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <MockMap pins={pins} routes height={320} />
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-ink-900">Alertas importantes</h3>
            <Badge tone="danger">{notifications.length}</Badge>
          </div>
          <div className="space-y-2">
            {notifications.map((n) => (
              <Link key={n.id} href={n.href} className="flex gap-3 p-3 rounded-xl border border-ink-100 hover:border-brand-200 hover:bg-brand-50/40 transition group">
                <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                  n.tone === "danger" ? "bg-danger-50 text-danger-600" : n.tone === "warn" ? "bg-warn-50 text-warn-600" :
                  n.tone === "aqua" ? "bg-aqua-50 text-aqua-600" : "bg-brand-50 text-brand-600"}`}>
                  <Zap className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink-800">{n.type}</p>
                  <p className="text-xs text-ink-500 truncate">{n.text}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-300 group-hover:text-brand-500" />
              </Link>
            ))}
          </div>
        </Card>
      </div>

      {/* quick actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {quick.map((q) => (
          <Link key={q.label} href={q.href} onClick={() => toast(`Abriendo: ${q.label}`, "info")}
            className="card card-hover p-5 flex items-center gap-4 group">
            <span className={`kpi-icon ${q.tone === "brand" ? "bg-brand-50 text-brand-600" : q.tone === "aqua" ? "bg-aqua-50 text-aqua-600" : q.tone === "warn" ? "bg-warn-50 text-warn-600" : "bg-success-50 text-success-600"}`}>
              <q.icon className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <p className="font-semibold text-ink-900 text-sm">{q.label}</p>
              <p className="text-xs text-ink-400">Acceso rápido</p>
            </div>
            <ArrowRight className="h-4 w-4 text-ink-300 group-hover:translate-x-1 transition" />
          </Link>
        ))}
      </div>

      {/* latest orders */}
      <Card className="mt-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
          <div>
            <h3 className="font-bold text-ink-900">Últimos pedidos</h3>
            <p className="text-sm text-ink-500">Actividad reciente del día</p>
          </div>
          <Link href="/pedidos" className="btn-ghost btn-sm">Ver todos</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-ink-50/50"><tr>
              <th className="th">Pedido</th><th className="th">Cliente</th><th className="th">Zona</th>
              <th className="th">Total</th><th className="th">Pago</th><th className="th">Repartidor</th><th className="th">Estado</th><th className="th"></th>
            </tr></thead>
            <tbody className="divide-y divide-ink-50">
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id} className="row-hover">
                  <td className="td font-bold text-ink-900">{o.id}</td>
                  <td className="td">{o.client}</td>
                  <td className="td"><Badge tone="ink">{o.zone}</Badge></td>
                  <td className="td font-semibold">{cop(o.total)}</td>
                  <td className="td text-ink-500">{o.pay}</td>
                  <td className="td text-ink-500">{o.driver}</td>
                  <td className="td"><StatusBadge status={o.status} map={orderStatuses} /></td>
                  <td className="td"><Link href="/pedidos" className="text-brand-600 hover:text-brand-700"><ArrowRight className="h-4 w-4" /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
