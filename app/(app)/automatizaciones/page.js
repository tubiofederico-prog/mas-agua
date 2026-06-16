"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, Modal, useToast, Toggle } from "@/components/ui";
import { automations } from "@/lib/data";
import {
  Zap, Plus, MessageCircle, Bell, Play, Pencil, MessageSquare, Activity, GitBranch,
} from "lucide-react";

const channelIcon = { "WhatsApp": MessageCircle, "Interno": Bell };

export default function Automatizaciones() {
  const toast = useToast();
  const [list, setList] = useState(automations);
  const [open, setOpen] = useState(false);

  function toggle(id) {
    setList((l) => l.map((a) => a.id === id ? { ...a, status: !a.status } : a));
    toast("Automatización actualizada");
  }

  return (
    <>
      <PageHead title="Automatizaciones" subtitle="Flujos automáticos por WhatsApp e internos"
        actions={<button onClick={() => setOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Crear automatización</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Zap} label="Automatizaciones" value={list.length} tone="brand" />
        <Kpi icon={Play} label="Activas" value={list.filter((a) => a.status).length} tone="success" />
        <Kpi icon={Activity} label="Ejecuciones (mes)" value="15.246" delta="+22%" tone="aqua" />
        <Kpi icon={MessageCircle} label="Mensajes WhatsApp" value="14.292" tone="success" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((a) => {
          const Icon = channelIcon[a.channel] || Zap;
          return (
            <Card key={a.id} className="p-5 card-hover" hover>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className={`h-10 w-10 rounded-xl flex items-center justify-center ${a.channel === "WhatsApp" ? "bg-success-50 text-success-600" : "bg-brand-50 text-brand-600"}`}><Icon className="h-5 w-5" /></span>
                  <div><p className="font-bold text-ink-900 text-sm">{a.name}</p><Badge tone={a.channel === "WhatsApp" ? "success" : "brand"}>{a.channel}</Badge></div>
                </div>
                <Toggle checked={a.status} onChange={() => toggle(a.id)} />
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-ink-600"><GitBranch className="h-3.5 w-3.5 text-ink-400" /> Trigger: <span className="font-medium text-ink-800">{a.trigger}</span></div>
                <div className="flex items-center gap-2 text-ink-600"><Activity className="h-3.5 w-3.5 text-ink-400" /> {a.runs.toLocaleString("es-CO")} ejecuciones</div>
                <div className="flex items-center gap-2 text-ink-400 text-xs">Última: {a.last}</div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-ink-100">
                <Badge tone={a.status ? "success" : "ink"} dot>{a.status ? "Activa" : "Pausada"}</Badge>
                <div className="flex gap-1">
                  <button onClick={() => toast(`Probando "${a.name}"...`, "info")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-aqua-50 hover:text-aqua-600"><Play className="h-4 w-4" /></button>
                  <button onClick={() => setOpen(true)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><Pencil className="h-4 w-4" /></button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Crear automatización" subtitle="Define el flujo: evento → condición → acción" size="md"
        footer={<><button onClick={() => setOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setOpen(false); toast("Automatización creada y activada ✅"); }} className="btn-primary"><Zap className="h-4 w-4" /> Crear y activar</button></>}>
        <div className="space-y-4">
          <div><label className="label">Nombre</label><input className="input" placeholder="Ej: Recordatorio post-venta" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Evento disparador</label><select className="input"><option>Pedido creado</option><option>Pedido en ruta</option><option>7 días sin pedido</option><option>Stock {'<'} mínimo</option><option>Pedido no entregado</option></select></div>
            <div><label className="label">Canal</label><select className="input"><option>WhatsApp</option><option>Interno</option><option>Email</option></select></div>
          </div>
          <div><label className="label">Condición</label><input className="input" placeholder="Ej: Cliente tipo Negocio en Zona Centro" /></div>
          <div><label className="label flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> Mensaje</label><textarea className="input min-h-[80px]" defaultValue="¡Hola {nombre}! 👋 ¿Necesitas reponer tu agua? Pide en 1 clic 💧" /></div>
          <div><label className="label">Frecuencia</label><select className="input"><option>Inmediata (al evento)</option><option>Diaria</option><option>Semanal</option></select></div>
        </div>
      </Modal>
    </>
  );
}
