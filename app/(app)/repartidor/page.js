"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Progress, Avatar } from "@/components/ui";
import { MockMap } from "@/components/map";
import { drivers, orders, cop } from "@/lib/data";
import {
  Bike, Navigation, CheckCircle2, DollarSign, AlertTriangle, Phone, Package,
  MapPin, Clock, Truck, Star, Battery, Signal, Wifi, ChevronRight, Gauge,
} from "lucide-react";

const incidents = ["Cliente ausente", "Dirección incorrecta", "Pago no realizado", "Producto dañado", "Otro"];

export default function Repartidor() {
  const toast = useToast();
  const [view, setView] = useState("app"); // app | fleet
  const [incOpen, setIncOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [delivered, setDelivered] = useState([]);
  const driver = drivers[1];
  const stops = orders.slice(0, 5);

  return (
    <>
      <PageHead title="Repartidores" subtitle="App del repartidor + flota en tiempo real"
        actions={<div className="flex items-center gap-1 p-1 bg-ink-100 rounded-xl">
          {[["app", "App repartidor"], ["fleet", "Flota"]].map(([id, l]) => (
            <button key={id} onClick={() => setView(id)} className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${view === id ? "bg-white text-ink-900 shadow-sm" : "text-ink-500"}`}>{l}</button>
          ))}
        </div>} />

      {view === "fleet" ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <Kpi icon={Bike} label="Repartidores activos" value="3 / 5" tone="brand" />
            <Kpi icon={Package} label="Entregas hoy" value="58" tone="aqua" />
            <Kpi icon={CheckCircle2} label="Completadas" value="34" tone="success" />
            <Kpi icon={Star} label="Rating promedio" value="4.7" tone="warn" />
          </div>
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-ink-50/50"><tr><th className="th">Repartidor</th><th className="th">Zona</th><th className="th">Vehículo</th><th className="th">Entregas</th><th className="th">Carga</th><th className="th">Rating</th><th className="th">Estado</th></tr></thead>
                <tbody className="divide-y divide-ink-50">
                  {drivers.map((d) => (
                    <tr key={d.id} className="row-hover">
                      <td className="td"><div className="flex items-center gap-3"><Avatar name={d.name} tone="brand" size="sm" /><span className="font-semibold text-ink-900">{d.name}</span></div></td>
                      <td className="td"><Badge tone="ink">{d.zone}</Badge></td>
                      <td className="td text-ink-500">{d.vehicle}</td>
                      <td className="td">{d.done}/{d.deliveries}</td>
                      <td className="td w-32"><Progress value={d.load} tone={d.load > 85 ? "danger" : "brand"} /></td>
                      <td className="td"><span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-warn-500 fill-warn-500" /> {d.rating}</span></td>
                      <td className="td"><Badge tone={d.status === "Disponible" ? "success" : d.status === "En ruta" ? "aqua" : "ink"} dot>{d.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
          {/* phone mockup */}
          <div className="mx-auto w-full max-w-[380px]">
            <div className="rounded-[2.5rem] border-[10px] border-ink-900 bg-ink-900 shadow-lift overflow-hidden">
              {/* status bar */}
              <div className="bg-brand-700 text-white px-5 pt-3 pb-4">
                <div className="flex items-center justify-between text-[11px] mb-3"><span>9:41</span><div className="flex items-center gap-1"><Signal className="h-3 w-3" /><Wifi className="h-3 w-3" /><Battery className="h-3.5 w-3.5" /></div></div>
                <div className="flex items-center gap-3">
                  <Avatar name={driver.name} tone="aqua" size="md" />
                  <div className="flex-1"><p className="font-bold">{driver.name}</p><p className="text-xs text-white/70">{driver.vehicle} · ⭐ {driver.rating}</p></div>
                  <Badge tone="success" dot>En ruta</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <div className="bg-white/10 rounded-xl p-2 text-center"><p className="font-bold">{driver.done}/{driver.deliveries}</p><p className="text-[10px] text-white/60">entregas</p></div>
                  <div className="bg-white/10 rounded-xl p-2 text-center"><p className="font-bold">{driver.load}%</p><p className="text-[10px] text-white/60">carga</p></div>
                  <div className="bg-white/10 rounded-xl p-2 text-center"><p className="font-bold">{cop(184000)}</p><p className="text-[10px] text-white/60">cobrado</p></div>
                </div>
              </div>
              {/* next delivery */}
              <div className="bg-white p-4 space-y-3 max-h-[460px] overflow-y-auto">
                <div className="rounded-2xl border-2 border-brand-200 bg-brand-50/50 p-4">
                  <div className="flex items-center justify-between"><span className="badge bg-brand-600 text-white">Próxima entrega</span><span className="text-xs text-ink-400 flex items-center gap-1"><Clock className="h-3 w-3" /> 8 min</span></div>
                  <p className="font-bold text-ink-900 mt-2">{stops[0].client}</p>
                  <p className="text-sm text-ink-500 flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Cra 5 #21-14, {stops[0].zone}</p>
                  <p className="text-sm text-ink-700 mt-1 font-medium">{stops[0].items.map((i) => `${i.q}× ${i.p}`).join(", ")}</p>
                  <div className="flex items-center justify-between mt-2"><span className="font-bold text-ink-900">{cop(stops[0].total)}</span><Badge tone="warn">Efectivo</Badge></div>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <button onClick={() => toast("Abriendo Google Maps...", "info")} className="btn-soft btn-sm justify-center"><Navigation className="h-3.5 w-3.5" /> Navegar</button>
                    <button onClick={() => toast("Llamando al cliente...", "info")} className="btn-ghost btn-sm justify-center"><Phone className="h-3.5 w-3.5" /> Llamar</button>
                  </div>
                  <button onClick={() => { setDelivered([...delivered, stops[0].id]); toast("Entrega marcada ✅"); }} className="btn-primary w-full mt-2 btn-sm justify-center"><CheckCircle2 className="h-3.5 w-3.5" /> Marcar como entregado</button>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <button onClick={() => setPayOpen(true)} className="btn-ghost btn-sm justify-center"><DollarSign className="h-3.5 w-3.5 text-success-600" /> Cobro</button>
                    <button onClick={() => setIncOpen(true)} className="btn-danger btn-sm justify-center"><AlertTriangle className="h-3.5 w-3.5" /> Incidencia</button>
                  </div>
                </div>
                {/* remaining stops */}
                <p className="text-xs font-bold uppercase text-ink-400 px-1">Paradas restantes</p>
                {stops.slice(1).map((s, i) => (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100">
                    <span className="h-7 w-7 rounded-full bg-ink-100 text-ink-500 flex items-center justify-center text-xs font-bold">{i + 2}</span>
                    <div className="flex-1"><p className="text-sm font-semibold text-ink-800">{s.client}</p><p className="text-xs text-ink-400">{s.zone} · {s.weight} kg</p></div>
                    {delivered.includes(s.id) ? <CheckCircle2 className="h-4 w-4 text-success-500" /> : <ChevronRight className="h-4 w-4 text-ink-300" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* live map + summary */}
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-3">Mapa de la ruta · {driver.zone}</h3>
              <MockMap height={340} routes pins={stops.map((s, i) => ({ lat: 30 + i * 12, lng: 25 + i * 13, tone: i === 0 ? "success" : "brand", driver: i === 0, pulse: i === 0, label: s.client }))} />
            </Card>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Kpi icon={Package} label="Pedidos asignados" value={driver.deliveries} tone="brand" />
              <Kpi icon={CheckCircle2} label="Entregados" value={driver.done} tone="success" />
              <Kpi icon={Gauge} label="Carga vehículo" value={`${driver.load}%`} tone="warn" />
              <Kpi icon={DollarSign} label="Cobrado hoy" value={cop(184000)} tone="aqua" />
            </div>
          </div>
        </div>
      )}

      <Modal open={incOpen} onClose={() => setIncOpen(false)} title="Reportar incidencia" subtitle={stops[0].client} size="sm"
        footer={<><button onClick={() => setIncOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setIncOpen(false); toast("Incidencia reportada"); }} className="btn-danger">Reportar</button></>}>
        <div className="space-y-2">
          {incidents.map((it, i) => (
            <label key={it} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100 hover:bg-ink-50 cursor-pointer">
              <input type="radio" name="inc" defaultChecked={i === 0} className="text-danger-600" /><span className="text-sm font-medium text-ink-700">{it}</span>
            </label>
          ))}
          <textarea className="input min-h-[60px] mt-2" placeholder="Detalle adicional (opcional)..." />
        </div>
      </Modal>

      <Modal open={payOpen} onClose={() => setPayOpen(false)} title="Registrar cobro" subtitle={`${stops[0].client} · ${cop(stops[0].total)}`} size="sm"
        footer={<><button onClick={() => setPayOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setPayOpen(false); toast("Cobro registrado ✅"); }} className="btn-primary"><DollarSign className="h-4 w-4" /> Confirmar cobro</button></>}>
        <div className="space-y-3">
          <div><label className="label">Método de pago</label><div className="grid grid-cols-3 gap-2">{["Efectivo", "Transferencia", "Datáfono"].map((m, i) => <label key={m} className="chip border-ink-200 justify-center text-ink-600 hover:bg-ink-50 cursor-pointer"><input type="radio" name="pm" defaultChecked={i === 0} className="hidden" />{m}</label>)}</div></div>
          <div><label className="label">Monto recibido</label><input className="input" defaultValue={cop(stops[0].total)} /></div>
        </div>
      </Modal>
    </>
  );
}
