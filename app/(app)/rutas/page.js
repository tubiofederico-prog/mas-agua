"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Progress } from "@/components/ui";
import { MockMap } from "@/components/map";
import { routes, drivers, clients, orders } from "@/lib/data";
import {
  Route as RouteIcon, Plus, Sparkles, Eye, Truck, Send, MapPin, Package,
  Clock, Navigation, CheckCircle2, Gauge, Zap, ArrowRight,
} from "lucide-react";

const statusTone = { "En curso": "aqua", "Retrasada": "danger", "Programada": "ink", "Completada": "success" };

function RutasInner() {
  const sp = useSearchParams();
  const toast = useToast();
  const [newOpen, setNewOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [optimizing, setOptimizing] = useState(false);
  const [optimized, setOptimized] = useState(false);

  useEffect(() => { if (sp.get("new")) setNewOpen(true); }, [sp]);

  function optimize() {
    setOptimizing(true); setOptimized(false);
    setTimeout(() => { setOptimizing(false); setOptimized(true); toast("Rutas optimizadas con IA · −34% distancia"); }, 1600);
  }

  return (
    <>
      <PageHead title="Gestión de rutas" subtitle="4 rutas hoy · 58 entregas · 3 repartidores en campo"
        actions={<>
          <button onClick={optimize} className="btn-ghost btn-sm !px-3 !py-2"><Sparkles className="h-4 w-4 text-aqua-500" /> Optimizar con IA</button>
          <button onClick={() => setNewOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Crear ruta</button>
        </>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={RouteIcon} label="Rutas activas" value="3 / 4" tone="aqua" />
        <Kpi icon={Package} label="Entregas totales" value="58" tone="brand" />
        <Kpi icon={Gauge} label="Peso a despachar" value="1.862 kg" tone="warn" />
        <Kpi icon={Clock} label="Tiempo promedio" value="14 min" delta="-22%" tone="success" />
      </div>

      {optimized && (
        <Card className="p-4 mb-4 border-aqua-200 bg-aqua-50/50 flex items-center gap-3 animate-scale-in">
          <Sparkles className="h-5 w-5 text-aqua-600" />
          <div className="flex-1"><p className="font-semibold text-aqua-800 text-sm">Optimización aplicada</p><p className="text-xs text-aqua-700">La IA reordenó 58 paradas: −34% distancia, −18 min por ruta y +1 entrega por viaje.</p></div>
          <button onClick={() => toast("Cambios aplicados a las rutas")} className="btn-primary btn-sm">Aplicar</button>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-ink-900">Mapa de rutas del día</h3>
            {optimizing && <span className="text-xs text-aqua-600 flex items-center gap-1.5 animate-pulse"><Zap className="h-3.5 w-3.5" /> Optimizando con IA...</span>}
          </div>
          <MockMap routes height={380} pins={[
            ...clients.slice(0, 6).map((c, i) => ({ lat: c.lat, lng: c.lng, tone: ["brand", "aqua"][i % 2], label: c.name })),
            { lat: 44, lng: 30, tone: "success", driver: true, pulse: true, label: "Andrés" },
            { lat: 30, lng: 64, tone: "warn", driver: true, pulse: true, label: "Wilmer (retrasado)" },
          ]} />
        </Card>

        <div className="space-y-3">
          {routes.map((r) => (
            <Card key={r.id} className="p-4 card-hover cursor-pointer" hover>
              <div className="flex items-start justify-between" onClick={() => setDetail(r)}>
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center"><Truck className="h-4 w-4" /></span>
                  <div><p className="font-bold text-ink-900 text-sm">{r.id} · {r.zone}</p><p className="text-xs text-ink-400">{r.driver}</p></div>
                </div>
                <Badge tone={statusTone[r.status]} dot>{r.status}</Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                <div><p className="font-bold text-ink-800 text-sm">{r.orders}</p><p className="text-[11px] text-ink-400">pedidos</p></div>
                <div><p className="font-bold text-ink-800 text-sm">{r.weight} kg</p><p className="text-[11px] text-ink-400">peso</p></div>
                <div><p className="font-bold text-ink-800 text-sm">{r.eta}</p><p className="text-[11px] text-ink-400">ETA fin</p></div>
              </div>
              <div className="mt-3"><div className="flex justify-between text-xs mb-1"><span className="text-ink-500">Progreso</span><span className="font-semibold">{r.progress}%</span></div><Progress value={r.progress} tone={r.status === "Retrasada" ? "danger" : "brand"} /></div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => setDetail(r)} className="btn-ghost btn-sm flex-1"><Eye className="h-3.5 w-3.5" /> Ver ruta</button>
                <button onClick={() => toast(`Ruta ${r.id} enviada a ${r.driver}`)} className="btn-soft btn-sm flex-1"><Send className="h-3.5 w-3.5" /> Enviar</button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* detail */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail ? `Ruta ${detail.id}` : ""} subtitle={detail ? `${detail.driver} · ${detail.zone} · ${detail.vehicle}` : ""} size="lg"
        footer={<><button onClick={() => { toast("Ruta optimizada"); }} className="btn-ghost"><Sparkles className="h-4 w-4 text-aqua-500" /> Optimizar</button>
          <button onClick={() => { toast(`Ruta enviada a ${detail.driver} 📲`); setDetail(null); }} className="btn-primary"><Send className="h-4 w-4" /> Enviar ruta al repartidor</button></>}>
        {detail && (
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Peso total</p><p className="font-bold text-ink-800">{detail.weight} kg</p></div>
                <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Distancia</p><p className="font-bold text-ink-800">{detail.distance}</p></div>
                <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Pedidos</p><p className="font-bold text-ink-800">{detail.orders}</p></div>
                <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">ETA fin</p><p className="font-bold text-ink-800">{detail.eta}</p></div>
              </div>
              <MockMap height={220} routes pins={clients.slice(0, 5).map((c, i) => ({ lat: c.lat, lng: c.lng, tone: i === 0 ? "success" : "brand", label: c.name }))} />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase text-ink-400 mb-3">Orden de visitas</h4>
              <div className="space-y-0">
                {orders.slice(0, 5).map((o, i) => (
                  <div key={o.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-success-500 text-white" : i === 1 ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-500"}`}>{i + 1}</div>
                      {i < 4 && <div className="w-0.5 h-7 bg-ink-100" />}
                    </div>
                    <div className="pb-2 flex-1"><p className="text-sm font-semibold text-ink-800">{o.client}</p><p className="text-xs text-ink-400 flex items-center gap-1"><MapPin className="h-3 w-3" /> {o.zone} · {o.weight} kg</p></div>
                    {i === 0 && <Badge tone="success">Actual</Badge>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* new route */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Crear ruta" subtitle="Genera una nueva ruta de reparto" size="md"
        footer={<><button onClick={() => setNewOpen(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { setNewOpen(false); toast("Ruta creada y optimizada ✅"); }} className="btn-primary"><Sparkles className="h-4 w-4" /> Crear y optimizar</button></>}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Zona</label><select className="input">{["Centro","Zona Norte","Zona Sur","Ricaurte","El Salado","Picaleña"].map(z=><option key={z}>{z}</option>)}</select></div>
            <div><label className="label">Repartidor</label><select className="input">{drivers.map((d) => <option key={d.id}>{d.name}</option>)}</select></div>
          </div>
          <div><label className="label">Vehículo</label><select className="input"><option>Camión NPR (1.200 kg)</option><option>Moto carro NKR (400 kg)</option><option>Camioneta Luv (700 kg)</option></select></div>
          <div className="rounded-xl bg-aqua-50 border border-aqua-100 p-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-aqua-600" /><p className="text-xs text-aqua-800">La IA asignará automáticamente los pedidos confirmados de la zona y optimizará el orden de entrega.</p>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default function Rutas() {
  return <Suspense><RutasInner /></Suspense>;
}
