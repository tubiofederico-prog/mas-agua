"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Progress } from "@/components/ui";
import { Bars } from "@/components/charts";
import { production, products, cop } from "@/lib/data";
import {
  Factory, Plus, AlertTriangle, QrCode, CheckCircle2, Gauge, Package, Clock, TrendingUp,
} from "lucide-react";

const capData = [
  { name: "Botellón 19 L", value: 180 }, { name: "Bolsa 7 L", value: 420 },
  { name: "PET 600 ml", value: 960 }, { name: "Paca 300 ml", value: 60 }, { name: "PET 250 ml", value: 0 },
];

export default function Produccion() {
  const toast = useToast();
  const [open, setOpen] = useState(false);

  return (
    <>
      <PageHead title="Producción" subtitle="Control de planta · lunes 16 de junio · turno mañana"
        actions={<button onClick={() => setOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Registrar lote</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Factory} label="Producido hoy" value="1.620 u" delta="+8%" tone="brand" />
        <Kpi icon={Package} label="Lotes registrados" value="4" tone="aqua" />
        <Kpi icon={Gauge} label="Capacidad usada" value="86%" tone="warn" sub="Máx: 1.880 u/día" />
        <Kpi icon={Clock} label="Pendiente p/ pedidos" value="240 u" tone="danger" />
      </div>

      {/* alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-4">
        <Card className="p-4 flex items-center gap-3 border-warn-200 bg-warn-50/40"><AlertTriangle className="h-5 w-5 text-warn-600" /><div className="flex-1"><p className="text-sm font-semibold text-warn-800">Capacidad casi superada</p><p className="text-xs text-warn-700">Botellón 19 L al 92% de capacidad</p></div></Card>
        <Card className="p-4 flex items-center gap-3 border-danger-200 bg-danger-50/40"><AlertTriangle className="h-5 w-5 text-danger-600" /><div className="flex-1"><p className="text-sm font-semibold text-danger-800">Producto insuficiente</p><p className="text-xs text-danger-700">PET 250 ml sin producción hoy</p></div></Card>
        <Card className="p-4 flex items-center gap-3 border-brand-200 bg-brand-50/40"><Clock className="h-5 w-5 text-brand-600" /><div className="flex-1"><p className="text-sm font-semibold text-brand-800">Producción pendiente</p><p className="text-xs text-brand-700">12 pedidos confirmados requieren 240 u</p></div></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="font-bold text-ink-900 mb-1">Producción del día por producto</h3>
          <p className="text-sm text-ink-500 mb-2">Unidades producidas · turno mañana</p>
          <Bars data={capData} color="#1e66f0" />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-3">Pedidos vs capacidad</h3>
          <div className="space-y-4">
            {products.map((p, i) => {
              const need = [92, 64, 30, 78, 110][i];
              return (
                <div key={p.id}>
                  <div className="flex justify-between text-sm mb-1"><span className="text-ink-600">{p.name}</span><span className={`font-semibold ${need > 100 ? "text-danger-600" : "text-ink-700"}`}>{need}%</span></div>
                  <Progress value={Math.min(need, 100)} tone={need > 100 ? "danger" : need > 80 ? "warn" : "success"} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="mt-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
          <h3 className="font-bold text-ink-900">Lotes registrados hoy</h3>
          <button onClick={() => toast("Mostrando producción programada", "info")} className="btn-ghost btn-sm">Producción programada</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-ink-50/50"><tr><th className="th">Lote</th><th className="th">Producto</th><th className="th">Cantidad</th><th className="th">Hora</th><th className="th">Responsable</th><th className="th">Observaciones</th><th className="th">Estado</th><th className="th">QR</th></tr></thead>
            <tbody className="divide-y divide-ink-50">
              {production.map((l) => (
                <tr key={l.id} className="row-hover">
                  <td className="td font-bold text-ink-900">{l.id}</td>
                  <td className="td">{l.product}</td>
                  <td className="td font-semibold">{l.qty} u</td>
                  <td className="td text-ink-500">{l.hour}</td>
                  <td className="td text-ink-500">{l.resp}</td>
                  <td className="td text-ink-500">{l.obs}</td>
                  <td className="td"><Badge tone={l.status === "ok" ? "success" : "warn"} dot>{l.status === "ok" ? "Aprobado" : "Atención"}</Badge></td>
                  <td className="td"><button onClick={() => toast(`Código QR del lote ${l.id}`, "info")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><QrCode className="h-4 w-4" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Registrar lote de producción" subtitle="Nuevo lote · trazabilidad completa" size="md"
        footer={<><button onClick={() => setOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setOpen(false); toast("Lote registrado · QR generado ✅"); }} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Registrar lote</button></>}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="label">Producto</label><select className="input">{products.map((p) => <option key={p.id}>{p.name}</option>)}</select></div>
          <div><label className="label">Cantidad producida</label><input type="number" className="input" defaultValue={180} /></div>
          <div><label className="label">Hora</label><input type="time" className="input" defaultValue="06:30" /></div>
          <div><label className="label">Responsable</label><select className="input"><option>Equipo A</option><option>Equipo B</option></select></div>
          <div><label className="label">Turno</label><select className="input"><option>Mañana</option><option>Tarde</option></select></div>
          <div className="sm:col-span-2"><label className="label">Observaciones</label><textarea className="input min-h-[60px]" placeholder="Control de calidad, novedades..." /></div>
          <div className="sm:col-span-2 rounded-xl border border-dashed border-ink-200 p-4 flex items-center gap-3"><QrCode className="h-8 w-8 text-ink-400" /><div><p className="text-sm font-semibold text-ink-700">Código QR / trazabilidad</p><p className="text-xs text-ink-400">Se generará automáticamente al guardar el lote</p></div></div>
        </div>
      </Modal>
    </>
  );
}
