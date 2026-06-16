"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast } from "@/components/ui";
import { payments, cop } from "@/lib/data";
import {
  CreditCard, DollarSign, Clock, CheckCircle2, Link2, Send, FileCheck,
  Banknote, ArrowLeftRight, Smartphone, Eye, Receipt,
} from "lucide-react";

const statusTone = { "Pagado": "success", "Pendiente": "warn", "Por validar": "aqua", "Contra entrega": "ink", "Cancelado": "danger" };
const methodIcon = { "Efectivo": Banknote, "Transferencia": ArrowLeftRight, "Link de pago": Link2, "Datáfono": Smartphone };

const tabs = [
  { id: "todos", label: "Todos" }, { id: "Pagado", label: "Recibidos" }, { id: "Pendiente", label: "Pendientes" },
  { id: "Por validar", label: "Por validar" }, { id: "Contra entrega", label: "Contra entrega" },
];

export default function Pagos() {
  const toast = useToast();
  const [tab, setTab] = useState("todos");
  const [detail, setDetail] = useState(null);

  const filtered = payments.filter((p) => tab === "todos" || p.status === tab);
  const received = payments.filter((p) => p.status === "Pagado").reduce((s, p) => s + p.amount, 0);
  const pending = payments.filter((p) => p.status !== "Pagado").reduce((s, p) => s + p.amount, 0);

  return (
    <>
      <PageHead title="Pagos y cobranza" subtitle="Gestión de pagos, transferencias y links de cobro"
        actions={<button onClick={() => toast("Link de pago generado y enviado ✅")} className="btn-primary btn-sm !px-3 !py-2"><Link2 className="h-4 w-4" /> Enviar link de pago</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={DollarSign} label="Recibido hoy" value={cop(received)} delta="+14%" tone="success" />
        <Kpi icon={Clock} label="Por cobrar" value={cop(pending)} tone="warn" />
        <Kpi icon={ArrowLeftRight} label="Transferencias por validar" value="1" tone="aqua" />
        <Kpi icon={Link2} label="Links enviados" value="3" tone="brand" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex gap-2 p-4 border-b border-ink-100 overflow-x-auto scrollbar-none">
          {tabs.map((t) => <button key={t.id} onClick={() => setTab(t.id)} className={`chip whitespace-nowrap ${tab === t.id ? "border-brand-300 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-500 hover:bg-ink-50"}`}>{t.label}</button>)}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-ink-50/50"><tr><th className="th">ID</th><th className="th">Cliente</th><th className="th">Pedido</th><th className="th">Monto</th><th className="th">Medio</th><th className="th">Fecha</th><th className="th">Estado</th><th className="th text-right">Acciones</th></tr></thead>
            <tbody className="divide-y divide-ink-50">
              {filtered.map((p) => {
                const MI = methodIcon[p.method] || CreditCard;
                return (
                  <tr key={p.id} className="row-hover cursor-pointer" onClick={() => setDetail(p)}>
                    <td className="td font-bold text-ink-900">{p.id}</td>
                    <td className="td">{p.client}</td>
                    <td className="td text-ink-500">{p.order}</td>
                    <td className="td font-bold">{cop(p.amount)}</td>
                    <td className="td"><span className="flex items-center gap-1.5 text-ink-600"><MI className="h-3.5 w-3.5 text-ink-400" /> {p.method}</span></td>
                    <td className="td text-ink-500">{p.date}</td>
                    <td className="td"><Badge tone={statusTone[p.status]} dot>{p.status}</Badge></td>
                    <td className="td" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setDetail(p)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600"><Eye className="h-4 w-4" /></button>
                        {p.status === "Por validar" && <button onClick={() => toast("Transferencia validada ✅")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600"><FileCheck className="h-4 w-4" /></button>}
                        {p.status === "Pendiente" && <button onClick={() => toast("Recordatorio reenviado")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-warn-50 hover:text-warn-600"><Send className="h-4 w-4" /></button>}
                        {p.status !== "Pagado" && <button onClick={() => toast(`${p.id} marcado como pagado`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600"><CheckCircle2 className="h-4 w-4" /></button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={`Pago ${detail?.id}`} subtitle={detail?.client} size="sm"
        footer={<><button onClick={() => setDetail(null)} className="btn-ghost">Cerrar</button>{detail?.status !== "Pagado" && <button onClick={() => { setDetail(null); toast("Pago confirmado ✅"); }} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Marcar pagado</button>}</>}>
        {detail && (
          <div className="space-y-4">
            <div className="rounded-2xl water-gradient p-5 text-white text-center"><p className="text-sm text-white/80">Monto</p><p className="text-3xl font-extrabold">{cop(detail.amount)}</p><Badge tone={statusTone[detail.status]} className="!bg-white/20 !text-white mt-1">{detail.status}</Badge></div>
            <div className="rounded-xl border border-ink-100 divide-y divide-ink-50 text-sm">
              {[["Pedido", detail.order], ["Medio", detail.method], ["Fecha", detail.date], ["Cliente", detail.client]].map(([k, v]) => <div key={k} className="flex justify-between px-3 py-2"><span className="text-ink-400">{k}</span><span className="font-semibold text-ink-800">{v}</span></div>)}
            </div>
            <button onClick={() => toast("Mostrando comprobante", "info")} className="btn-ghost w-full"><Receipt className="h-4 w-4" /> Ver comprobante</button>
          </div>
        )}
      </Modal>
    </>
  );
}
