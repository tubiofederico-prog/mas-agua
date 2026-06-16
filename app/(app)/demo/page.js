"use client";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge } from "@/components/ui";
import { AreaTrend } from "@/components/charts";
import { salesByMonth, cop } from "@/lib/data";
import {
  Presentation, TrendingUp, Clock, DollarSign, Zap, CheckCircle2, XCircle,
  ArrowRight, Sparkles, Truck, MessageCircle, Factory, FileText, Target,
} from "lucide-react";

const beforeAfter = [
  { area: "Toma de pedidos", before: "WhatsApp, llamadas y Excel manual", after: "Pedidos automatizados + bot IA 24/7" },
  { area: "Rutas de reparto", before: "Armadas a mano, sin optimizar", after: "Optimización IA: −34% distancia" },
  { area: "Inventario", before: "Conteo manual, quiebres sorpresa", after: "Stock en tiempo real + alertas" },
  { area: "Producción", before: "Sin trazabilidad de lotes", after: "Lotes con QR y control de capacidad" },
  { area: "Facturación", before: "Manual, fuera de la DIAN", after: "Electrónica automática con Alegra" },
  { area: "Cobranza", before: "Pagos perdidos y sin registro", after: "Links de pago + conciliación" },
];

const impact = [
  { icon: Clock, label: "Tiempo operativo ahorrado", value: "32 h/sem", tone: "brand" },
  { icon: DollarSign, label: "Ahorro mensual estimado", value: cop(4200000), tone: "success" },
  { icon: TrendingUp, label: "Aumento en ventas", value: "+18%", tone: "aqua" },
  { icon: Truck, label: "Reducción de costos logísticos", value: "-34%", tone: "warn" },
];

const automated = [
  { icon: MessageCircle, t: "Atención y pedidos por WhatsApp con IA" },
  { icon: Truck, t: "Asignación y optimización de rutas" },
  { icon: Factory, t: "Planificación de producción diaria" },
  { icon: FileText, t: "Facturación electrónica DIAN" },
  { icon: Zap, t: "Alertas de stock y recompra" },
  { icon: Target, t: "Recuperación de clientes inactivos" },
];

export default function Demo() {
  return (
    <>
      <PageHead title="Demo Ejecutivo" subtitle="El impacto de Más Agua en tu operación · presentación para gerencia"
        actions={<Link href="/dashboard" className="btn-ghost btn-sm !px-3 !py-2">Ir al panel <ArrowRight className="h-4 w-4" /></Link>} />

      {/* hero */}
      <div className="rounded-3xl mesh-bg p-8 sm:p-12 text-white relative overflow-hidden mb-6">
        <div className="absolute -right-10 -top-10 text-[200px] opacity-10">💧</div>
        <span className="badge bg-white/15 text-white backdrop-blur">Transformación digital · Más Agua</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold mt-4 max-w-2xl leading-tight">De WhatsApp y Excel a una operación 100% digital e inteligente</h2>
        <p className="text-white/70 mt-3 max-w-xl text-lg">Una plataforma para centralizar pedidos, rutas, producción, inventario, pagos y facturación — con IA y automatización.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
          {impact.map((m) => (
            <div key={m.label} className="glass rounded-2xl p-4 border border-white/15">
              <m.icon className="h-6 w-6 mb-2" />
              <p className="text-2xl font-extrabold">{m.value}</p>
              <p className="text-xs text-white/60 mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* before vs after */}
      <Card className="p-6 mb-6">
        <h3 className="font-bold text-ink-900 text-lg mb-1">Antes vs Después</h3>
        <p className="text-sm text-ink-500 mb-5">Cómo cambia la operación con Más Agua</p>
        <div className="space-y-3">
          {beforeAfter.map((r) => (
            <div key={r.area} className="grid grid-cols-1 sm:grid-cols-[160px_1fr_1fr] gap-3 items-center">
              <p className="font-bold text-ink-800 text-sm">{r.area}</p>
              <div className="flex items-start gap-2 rounded-xl bg-danger-50/60 border border-danger-100 p-3"><XCircle className="h-4 w-4 text-danger-500 shrink-0 mt-0.5" /><span className="text-sm text-ink-600">{r.before}</span></div>
              <div className="flex items-start gap-2 rounded-xl bg-success-50/60 border border-success-100 p-3"><CheckCircle2 className="h-4 w-4 text-success-600 shrink-0 mt-0.5" /><span className="text-sm text-ink-700 font-medium">{r.after}</span></div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="font-bold text-ink-900 mb-1">Crecimiento proyectado de ventas</h3>
          <p className="text-sm text-ink-500 mb-2">Con la plataforma en operación (millones COP)</p>
          <AreaTrend data={salesByMonth} dataKey="ventas" color="#06abd4" height={260} />
        </Card>
        <Card className="p-6">
          <h3 className="font-bold text-ink-900 mb-4 flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-brand-500" /> Procesos automatizados</h3>
          <div className="space-y-2.5">
            {automated.map((a) => (
              <div key={a.t} className="flex items-center gap-3"><span className="h-8 w-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0"><a.icon className="h-4 w-4" /></span><span className="text-sm text-ink-700">{a.t}</span></div>
            ))}
          </div>
        </Card>
      </div>

      {/* indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[["428", "clientes activos", "brand"], ["94%", "entregas a tiempo", "success"], ["14 min", "tiempo prom. entrega", "aqua"], ["15.246", "mensajes automatizados", "warn"]].map(([v, l, t]) => (
          <Card key={l} className="p-5 text-center card-hover" hover>
            <p className={`text-3xl font-extrabold ${t === "brand" ? "text-brand-700" : t === "success" ? "text-success-600" : t === "aqua" ? "text-aqua-600" : "text-warn-600"}`}>{v}</p>
            <p className="text-sm text-ink-500 mt-1">{l}</p>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <Card className="p-8 water-gradient text-white text-center relative overflow-hidden">
        <div className="absolute -left-8 -bottom-8 text-[140px] opacity-15">🚀</div>
        <h3 className="text-2xl font-extrabold relative z-10">¿Listos para digitalizar Más Agua?</h3>
        <p className="text-white/80 mt-2 relative z-10 max-w-lg mx-auto">Esta plataforma está lista para implementarse. Comienza a operar de forma inteligente desde el primer día.</p>
        <div className="flex items-center justify-center gap-3 mt-6 relative z-10">
          <Link href="/dashboard" className="btn bg-white text-brand-700 px-6 py-3 font-bold hover:bg-white/90">Explorar el panel <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/portal" className="btn bg-white/15 text-white px-6 py-3 font-bold hover:bg-white/25 border border-white/30">Ver portal cliente</Link>
        </div>
      </Card>
    </>
  );
}
