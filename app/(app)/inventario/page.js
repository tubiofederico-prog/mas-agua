"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Progress, EmptyState } from "@/components/ui";
import { inventory, stockStatus } from "@/lib/data";
import {
  Boxes, Plus, Search, ArrowDownToLine, ArrowUpFromLine, Sliders, History,
  ShoppingBag, AlertTriangle, Package, Eye, TrendingDown, CheckCircle2,
} from "lucide-react";

const cats = ["Todas", "Botellones", "Bolsas", "Botellas PET", "Tapas", "Envases", "Etiquetas", "Pacas", "Insumos"];

export default function Inventario() {
  const toast = useToast();
  const [cat, setCat] = useState("Todas");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState(null); // entrada|salida|ajuste|orden
  const [detail, setDetail] = useState(null);

  const filtered = inventory.filter((i) => (cat === "Todas" || i.category === cat) && i.name.toLowerCase().includes(q.toLowerCase()));
  const critical = inventory.filter((i) => stockStatus(i.stock, i.min).tone === "danger").length;
  const low = inventory.filter((i) => stockStatus(i.stock, i.min).tone === "warn").length;

  const tones = { success: "success", warn: "warn", danger: "danger" };

  return (
    <>
      <PageHead title="Inventario" subtitle="Stock en tiempo real · productos terminados, materias primas e insumos"
        actions={<>
          <Link href="/inventario/alertas" className="btn-ghost btn-sm !px-3 !py-2"><AlertTriangle className="h-4 w-4 text-warn-600" /> Alertas de reposición</Link>
          <button onClick={() => setModal("orden")} className="btn-primary btn-sm !px-3 !py-2"><ShoppingBag className="h-4 w-4" /> Orden de compra</button>
        </>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Boxes} label="SKUs en inventario" value={inventory.length} tone="brand" />
        <Kpi icon={CheckCircle2} label="En nivel óptimo" value={inventory.length - critical - low} tone="success" />
        <Kpi icon={TrendingDown} label="Stock bajo" value={low} tone="warn" />
        <Kpi icon={AlertTriangle} label="Stock crítico" value={critical} tone="danger" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-ink-100">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar ítem..." className="input pl-10" />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`chip whitespace-nowrap ${cat === c ? "border-brand-300 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-500 hover:bg-ink-50"}`}>{c}</button>)}
          </div>
        </div>

        <div className="flex gap-2 px-4 py-3 border-b border-ink-100 overflow-x-auto scrollbar-none">
          <button onClick={() => setModal("entrada")} className="btn-ghost btn-sm whitespace-nowrap"><ArrowDownToLine className="h-3.5 w-3.5 text-success-600" /> Registrar entrada</button>
          <button onClick={() => setModal("salida")} className="btn-ghost btn-sm whitespace-nowrap"><ArrowUpFromLine className="h-3.5 w-3.5 text-danger-600" /> Registrar salida</button>
          <button onClick={() => setModal("ajuste")} className="btn-ghost btn-sm whitespace-nowrap"><Sliders className="h-3.5 w-3.5" /> Ajustar stock</button>
        </div>

        {filtered.length === 0 ? <EmptyState icon={Boxes} title="Sin ítems" subtitle="No hay ítems en esta categoría." /> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50/50"><tr><th className="th">Ítem</th><th className="th">Tipo</th><th className="th">Categoría</th><th className="th">Stock actual</th><th className="th">Mínimo</th><th className="th">Nivel</th><th className="th">Últ. movimiento</th><th className="th text-right">Acciones</th></tr></thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((i) => {
                  const st = stockStatus(i.stock, i.min);
                  return (
                    <tr key={i.id} className="row-hover cursor-pointer" onClick={() => setDetail(i)}>
                      <td className="td font-semibold text-ink-900">{i.name}</td>
                      <td className="td text-ink-500">{i.type}</td>
                      <td className="td"><Badge tone="ink">{i.category}</Badge></td>
                      <td className="td font-bold">{i.stock.toLocaleString("es-CO")} {i.unit}</td>
                      <td className="td text-ink-400">{i.min.toLocaleString("es-CO")}</td>
                      <td className="td"><div className="flex items-center gap-2"><Progress value={Math.min((i.stock / (i.min * 1.6)) * 100, 100)} tone={tones[st.tone]} className="w-20" /><Badge tone={st.tone} dot>{st.label}</Badge></div></td>
                      <td className="td text-ink-500">{i.move}</td>
                      <td className="td" onClick={(e) => e.stopPropagation()}><div className="flex items-center justify-end gap-1"><button onClick={() => setDetail(i)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600"><Eye className="h-4 w-4" /></button><button onClick={() => setModal("entrada")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600"><ArrowDownToLine className="h-4 w-4" /></button></div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* movement modals */}
      <Modal open={["entrada", "salida", "ajuste"].includes(modal)} onClose={() => setModal(null)}
        title={modal === "entrada" ? "Registrar entrada" : modal === "salida" ? "Registrar salida" : "Ajustar stock"} size="sm"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => { setModal(null); toast("Movimiento registrado ✅"); }} className="btn-primary">Confirmar</button></>}>
        <div className="space-y-3">
          <div><label className="label">Ítem</label><select className="input">{inventory.map((i) => <option key={i.id}>{i.name}</option>)}</select></div>
          <div><label className="label">Cantidad</label><input type="number" className="input" defaultValue={100} /></div>
          <div><label className="label">Motivo / Referencia</label><input className="input" placeholder="Ej: Compra proveedor, consumo producción..." /></div>
        </div>
      </Modal>

      {/* purchase order */}
      <Modal open={modal === "orden"} onClose={() => setModal(null)} title="Crear orden de compra" subtitle="Reposición de insumos" size="md"
        footer={<><button onClick={() => setModal(null)} className="btn-ghost">Cancelar</button><button onClick={() => { setModal(null); toast("Orden de compra enviada al proveedor ✅"); }} className="btn-primary"><ShoppingBag className="h-4 w-4" /> Enviar orden</button></>}>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Proveedor</label><select className="input"><option>Plastiquímicos S.A.S</option><option>Envases del Tolima</option><option>Etiquetas Andina</option></select></div>
            <div><label className="label">Fecha estimada</label><input type="date" className="input" defaultValue="2026-06-18" /></div>
          </div>
          <div><label className="label">Ítem</label><select className="input">{inventory.filter((i) => i.type !== "Producto terminado").map((i) => <option key={i.id}>{i.name}</option>)}</select></div>
          <div><label className="label">Cantidad a pedir</label><input type="number" className="input" defaultValue={5000} /></div>
        </div>
      </Modal>

      {/* product detail */}
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name} subtitle={detail ? `${detail.type} · ${detail.category}` : ""} size="lg"
        footer={<><button onClick={() => setDetail(null)} className="btn-ghost">Cerrar</button><button onClick={() => { setDetail(null); setModal("orden"); }} className="btn-primary"><ShoppingBag className="h-4 w-4" /> Crear orden de compra</button></>}>
        {detail && (() => {
          const st = stockStatus(detail.stock, detail.min);
          return (
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Stock actual</p><p className="font-bold text-ink-800 text-lg">{detail.stock.toLocaleString("es-CO")} {detail.unit}</p></div>
                  <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Stock mínimo</p><p className="font-bold text-ink-800 text-lg">{detail.min.toLocaleString("es-CO")}</p></div>
                </div>
                <div className={`rounded-xl p-3 ${st.tone === "danger" ? "bg-danger-50" : st.tone === "warn" ? "bg-warn-50" : "bg-success-50"}`}>
                  <p className="text-xs text-ink-400">Estado</p><Badge tone={st.tone} dot>{st.label}</Badge>
                  <p className="text-sm text-ink-600 mt-2">Consumo promedio: <span className="font-semibold">~{Math.round(detail.min / 3)} {detail.unit}/día</span></p>
                  <p className="text-sm text-ink-600">Proyección de agotamiento: <span className="font-semibold text-danger-600">{st.tone === "danger" ? "2 días" : st.tone === "warn" ? "5 días" : "14 días"}</span></p>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-ink-400 mb-2 flex items-center gap-1"><History className="h-3.5 w-3.5" /> Movimientos recientes</h4>
                <div className="space-y-2">
                  {[["Entrada", "+500", "success", "Hace 2 h"], ["Salida producción", "-180", "danger", "Hace 5 h"], ["Ajuste", "-12", "warn", "Ayer"], ["Entrada", "+1.000", "success", "Hace 2 días"]].map(([t, q, tone, time], k) => (
                    <div key={k} className="flex items-center gap-3 text-sm"><span className={`h-7 w-7 rounded-lg flex items-center justify-center ${tone === "success" ? "bg-success-50 text-success-600" : tone === "danger" ? "bg-danger-50 text-danger-600" : "bg-warn-50 text-warn-600"}`}><Package className="h-3.5 w-3.5" /></span><div className="flex-1"><p className="font-medium text-ink-700">{t}</p><p className="text-xs text-ink-400">{time}</p></div><span className={`font-bold ${tone === "success" ? "text-success-600" : tone === "danger" ? "text-danger-600" : "text-warn-600"}`}>{q}</span></div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
      </Modal>
    </>
  );
}
