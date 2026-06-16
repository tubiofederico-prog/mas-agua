"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Tabs, Toggle } from "@/components/ui";
import { invoices, cop, company } from "@/lib/data";
import {
  FileText, Plus, RefreshCw, Download, Eye, CheckCircle2, Link2, Settings,
  Cloud, CloudOff, Activity, KeyRound,
} from "lucide-react";

const statusTone = { "Emitida": "success", "Pendiente": "warn", "Borrador": "ink" };
const alegraTone = { "Sincronizada": "success", "Por sincronizar": "warn", "—": "ink" };

export default function Facturacion() {
  const toast = useToast();
  const [tab, setTab] = useState("facturas");
  const [genOpen, setGenOpen] = useState(false);
  const [viewInv, setViewInv] = useState(null);
  const [syncing, setSyncing] = useState(false);

  function sync() { setSyncing(true); setTimeout(() => { setSyncing(false); toast("Sincronización con Alegra completada ✅"); }, 1500); }

  return (
    <>
      <PageHead title="Facturación electrónica" subtitle="Emisión DIAN e integración con Alegra"
        actions={<>
          <button onClick={sync} className="btn-ghost btn-sm !px-3 !py-2"><RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} /> Sincronizar Alegra</button>
          <button onClick={() => setGenOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Generar factura</button>
        </>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={FileText} label="Facturas del mes" value="142" delta="+9%" tone="brand" />
        <Kpi icon={CheckCircle2} label="Emitidas" value="138" tone="success" />
        <Kpi icon={Activity} label="Pendientes" value="4" tone="warn" />
        <Kpi icon={Cloud} label="Sincronizadas Alegra" value="138" tone="aqua" />
      </div>

      <Tabs tabs={[{ id: "facturas", label: "Facturas" }, { id: "integracion", label: "Integración Alegra" }]} active={tab} onChange={setTab} />

      {tab === "facturas" ? (
        <Card className="mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50/50"><tr><th className="th">Factura</th><th className="th">Cliente</th><th className="th">NIT / CC</th><th className="th">Valor</th><th className="th">Estado</th><th className="th">Alegra</th><th className="th">Fecha</th><th className="th text-right">Acciones</th></tr></thead>
              <tbody className="divide-y divide-ink-50">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="row-hover">
                    <td className="td font-bold text-ink-900">{inv.id}</td>
                    <td className="td">{inv.client}</td>
                    <td className="td text-ink-500">{inv.nit}</td>
                    <td className="td font-bold">{cop(inv.amount)}</td>
                    <td className="td"><Badge tone={statusTone[inv.status]} dot>{inv.status}</Badge></td>
                    <td className="td"><Badge tone={alegraTone[inv.alegra]}>{inv.alegra}</Badge></td>
                    <td className="td text-ink-500">{inv.date}</td>
                    <td className="td">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setViewInv(inv)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600"><Eye className="h-4 w-4" /></button>
                        <button onClick={() => toast(`Descargando ${inv.id}.pdf`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><Download className="h-4 w-4" /></button>
                        {inv.alegra !== "Sincronizada" && <button onClick={() => toast(`${inv.id} sincronizada con Alegra`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600"><RefreshCw className="h-4 w-4" /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <Card className="p-5 lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-12 w-12 rounded-xl bg-success-50 flex items-center justify-center"><Cloud className="h-6 w-6 text-success-600" /></div>
              <div className="flex-1"><h3 className="font-bold text-ink-900">Integración Alegra</h3><p className="text-sm text-ink-500">Facturación electrónica DIAN</p></div>
              <Badge tone="success" dot>Conectado</Badge>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="label flex items-center gap-1"><KeyRound className="h-3.5 w-3.5" /> API Key</label><input className="input font-mono" defaultValue="alg_live_8f3a••••••••2c91" readOnly /></div>
              <div><label className="label">Usuario Alegra</label><input className="input" defaultValue="contabilidad@masagua.co" readOnly /></div>
              <div><label className="label">Resolución DIAN</label><input className="input" defaultValue="18764000123456" readOnly /></div>
              <div><label className="label">Prefijo</label><input className="input" defaultValue="FE" readOnly /></div>
            </div>
            <div className="flex items-center justify-between mt-5 p-3 rounded-xl bg-ink-50">
              <div><p className="text-sm font-semibold text-ink-800">Sincronización automática</p><p className="text-xs text-ink-400">Emite y sincroniza cada factura al confirmar pedido</p></div>
              <Toggle checked={true} onChange={() => toast("Configuración actualizada")} />
            </div>
            <div className="flex gap-2 mt-4"><button onClick={sync} className="btn-primary"><RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} /> Sincronizar ahora</button><button onClick={() => toast("Conexión probada · OK", "info")} className="btn-ghost">Probar conexión</button></div>
          </Card>
          <div className="space-y-4">
            <Card className="p-5"><h3 className="font-bold text-ink-900 mb-1">Estado</h3>
              <div className="space-y-3 mt-3 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Conexión</span><Badge tone="success" dot>Activa</Badge></div>
                <div className="flex justify-between"><span className="text-ink-500">Última sincronización</span><span className="font-semibold text-ink-800">Hace 8 min</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Facturas sincronizadas</span><span className="font-semibold text-ink-800">138 / 142</span></div>
              </div>
            </Card>
            <Card className="p-5"><h3 className="font-bold text-ink-900 mb-3 flex items-center gap-1.5"><Activity className="h-4 w-4" /> Logs recientes</h3>
              <div className="space-y-2 text-xs font-mono">
                {[["08:12", "FE-1042 sincronizada", "success"], ["08:05", "FE-1041 sincronizada", "success"], ["07:58", "FE-1040 en cola", "warn"], ["07:30", "Token renovado", "brand"]].map(([t, m, tone], i) => (
                  <div key={i} className="flex gap-2"><span className="text-ink-400">{t}</span><span className={tone === "success" ? "text-success-600" : tone === "warn" ? "text-warn-600" : "text-brand-600"}>●</span><span className="text-ink-600">{m}</span></div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      <Modal open={genOpen} onClose={() => setGenOpen(false)} title="Generar factura" subtitle="Factura electrónica DIAN" size="md"
        footer={<><button onClick={() => setGenOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setGenOpen(false); toast("Factura generada y sincronizada con Alegra ✅"); }} className="btn-primary"><FileText className="h-4 w-4" /> Generar y emitir</button></>}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="label">Cliente</label><select className="input"><option>Hotel Estelar Plaza</option><option>Colegio San José</option><option>Tienda Doña Marta</option></select></div>
          <div><label className="label">Pedido asociado</label><select className="input"><option>PD-2041</option><option>PD-2040</option></select></div>
          <div><label className="label">Tipo</label><select className="input"><option>Factura electrónica</option><option>Documento equivalente</option></select></div>
          <div className="sm:col-span-2 flex items-center justify-between p-3 rounded-xl bg-aqua-50 border border-aqua-100"><span className="text-sm text-aqua-800 flex items-center gap-2"><RefreshCw className="h-4 w-4" /> Sincronizar con Alegra al emitir</span><Toggle checked={true} onChange={() => {}} /></div>
        </div>
      </Modal>

      {/* invoice preview */}
      <Modal open={!!viewInv} onClose={() => setViewInv(null)} title={`Factura ${viewInv?.id}`} size="md"
        footer={<><button onClick={() => setViewInv(null)} className="btn-ghost">Cerrar</button><button onClick={() => toast("PDF descargado")} className="btn-primary"><Download className="h-4 w-4" /> Descargar PDF</button></>}>
        {viewInv && (
          <div className="rounded-xl border border-ink-200 p-5 text-sm">
            <div className="flex justify-between items-start border-b border-ink-100 pb-3 mb-3">
              <div><p className="font-extrabold text-ink-900 text-base">{company.name} S.A.S</p><p className="text-xs text-ink-400">NIT {company.nit}</p><p className="text-xs text-ink-400">{company.city}</p></div>
              <div className="text-right"><Badge tone="brand">FACTURA ELECTRÓNICA</Badge><p className="font-bold text-ink-900 mt-1">{viewInv.id}</p><p className="text-xs text-ink-400">{viewInv.date} 2026</p></div>
            </div>
            <p className="text-xs text-ink-400">Cliente</p><p className="font-semibold text-ink-800">{viewInv.client}</p><p className="text-xs text-ink-500">{viewInv.nit}</p>
            <table className="w-full mt-3 text-xs">
              <thead><tr className="text-ink-400 border-b border-ink-100"><th className="text-left py-1">Descripción</th><th className="text-right">Cant</th><th className="text-right">Valor</th></tr></thead>
              <tbody>
                <tr><td className="py-1">Botellón 19 L</td><td className="text-right">12</td><td className="text-right">{cop(108000)}</td></tr>
                <tr><td className="py-1">Botella PET 600 ml</td><td className="text-right">48</td><td className="text-right">{cop(86400)}</td></tr>
              </tbody>
            </table>
            <div className="flex justify-between border-t border-ink-100 mt-3 pt-2 font-bold text-ink-900"><span>Total</span><span>{cop(viewInv.amount)}</span></div>
            <p className="text-[10px] text-ink-400 mt-3 text-center">CUFE: 8a3f9c1d4e7b2f6a9c0d3e5f7a1b8c2d · Validado DIAN</p>
          </div>
        )}
      </Modal>
    </>
  );
}
