"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, Modal, useToast, Progress } from "@/components/ui";
import { MockMap } from "@/components/map";
import { zones, clients, drivers } from "@/lib/data";
import { Map, Plus, Users, Truck, Package, Pencil, UserPlus, Eye } from "lucide-react";

export default function Zonas() {
  const toast = useToast();
  const [newOpen, setNewOpen] = useState(false);
  const [assign, setAssign] = useState(null);
  const pins = clients.map((c, i) => ({ lat: c.lat, lng: c.lng, tone: ["brand", "aqua", "success", "warn"][i % 4], label: `${c.name} · ${c.zone}` }));

  return (
    <>
      <PageHead title="Segmentación por zonas" subtitle="6 zonas de cobertura en Ibagué · 428 clientes distribuidos"
        actions={<button onClick={() => setNewOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Crear zona</button>} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="font-bold text-ink-900 mb-3">Mapa de cobertura · Ibagué</h3>
          <MockMap pins={pins} height={420} />
          <div className="flex flex-wrap gap-3 mt-3">
            {zones.map((z) => (
              <div key={z.id} className="flex items-center gap-1.5 text-xs text-ink-500">
                <span className={`h-2.5 w-2.5 rounded-full ${z.color === "brand" ? "bg-brand-500" : z.color === "aqua" ? "bg-aqua-500" : z.color === "success" ? "bg-success-500" : "bg-warn-500"}`} />{z.name}
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-3">
          {zones.map((z) => {
            const usage = Math.round((z.pending / z.capacity) * 100);
            return (
              <Card key={z.id} className="p-4 card-hover" hover>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-9 w-9 rounded-lg flex items-center justify-center ${z.color === "brand" ? "bg-brand-50 text-brand-600" : z.color === "aqua" ? "bg-aqua-50 text-aqua-600" : z.color === "success" ? "bg-success-50 text-success-600" : "bg-warn-50 text-warn-600"}`}><Map className="h-4 w-4" /></span>
                    <div><p className="font-bold text-ink-900 text-sm">{z.name}</p><p className="text-xs text-ink-400">{z.clients} clientes</p></div>
                  </div>
                  <button onClick={() => toast(`Editar ${z.name}`, "info")} className="h-7 w-7 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><Pencil className="h-3.5 w-3.5" /></button>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-ink-500">
                  <Truck className="h-3.5 w-3.5" />
                  {z.driver === "Sin asignar"
                    ? <button onClick={() => setAssign(z)} className="text-warn-600 font-semibold hover:underline">Asignar repartidor</button>
                    : <span className="font-medium text-ink-700">{z.driver}</span>}
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1"><span className="text-ink-500">Capacidad de reparto</span><span className="font-semibold text-ink-700">{z.pending}/{z.capacity}</span></div>
                  <Progress value={usage} tone={usage > 80 ? "danger" : usage > 50 ? "warn" : "success"} />
                </div>
                <div className="flex gap-2 mt-3">
                  <Link href="/clientes" className="btn-ghost btn-sm flex-1"><Eye className="h-3.5 w-3.5" /> Clientes</Link>
                  <button onClick={() => setAssign(z)} className="btn-soft btn-sm flex-1"><UserPlus className="h-3.5 w-3.5" /> Asignar</button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Crear zona" subtitle="Define una nueva zona de cobertura" size="md"
        footer={<><button onClick={() => setNewOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setNewOpen(false); toast("Zona creada correctamente"); }} className="btn-primary">Crear zona</button></>}>
        <div className="space-y-4">
          <div><label className="label">Nombre de la zona</label><input className="input" placeholder="Ej: Zona Oriente" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Repartidor asignado</label><select className="input"><option>Sin asignar</option>{drivers.map((d) => <option key={d.id}>{d.name}</option>)}</select></div>
            <div><label className="label">Capacidad diaria</label><input className="input" defaultValue={60} type="number" /></div>
          </div>
          <div><label className="label">Color identificador</label><div className="flex gap-2">{["bg-brand-500","bg-aqua-500","bg-success-500","bg-warn-500","bg-danger-500"].map((c)=><span key={c} className={`h-8 w-8 rounded-lg ${c} cursor-pointer ring-2 ring-transparent hover:ring-ink-300`} />)}</div></div>
        </div>
      </Modal>

      <Modal open={!!assign} onClose={() => setAssign(null)} title="Asignar repartidor" subtitle={assign?.name} size="sm"
        footer={<><button onClick={() => setAssign(null)} className="btn-ghost">Cancelar</button><button onClick={() => { setAssign(null); toast("Repartidor asignado a la zona ✅"); }} className="btn-primary">Asignar</button></>}>
        <div className="space-y-2">
          {drivers.map((d) => (
            <label key={d.id} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100 hover:bg-ink-50 cursor-pointer">
              <input type="radio" name="driver" className="text-brand-600" />
              <div className="flex-1"><p className="text-sm font-semibold text-ink-800">{d.name}</p><p className="text-xs text-ink-400">{d.vehicle} · ⭐ {d.rating}</p></div>
              <Badge tone={d.status === "Disponible" ? "success" : "warn"}>{d.status}</Badge>
            </label>
          ))}
        </div>
      </Modal>
    </>
  );
}
