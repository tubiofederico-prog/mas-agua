"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Avatar, Toggle, Tabs, useToast, Modal } from "@/components/ui";
import { conversations, chatThread, cop } from "@/lib/data";
import {
  MessageCircle, Search, Send, Sparkles, ShoppingCart, Phone, MoreVertical,
  Bot, Settings, Clock, Zap, CheckCheck, Plus,
} from "lucide-react";

export default function WhatsApp() {
  const toast = useToast();
  const [tab, setTab] = useState("chats");
  const [active, setActive] = useState(conversations[0]);
  const [iaOn, setIaOn] = useState(true);
  const [convertOpen, setConvertOpen] = useState(false);
  const [msg, setMsg] = useState("");

  return (
    <>
      <PageHead title="WhatsApp IA" subtitle="Centro de conversaciones con chatbot inteligente · 3 sin leer"
        actions={<div className="flex items-center gap-2">
          <span className="text-sm text-ink-500">IA activa</span><Toggle checked={iaOn} onChange={(v) => { setIaOn(v); toast(v ? "IA activada" : "IA desactivada", "info"); }} />
        </div>} />

      <Tabs tabs={[{ id: "chats", label: "Conversaciones" }, { id: "config", label: "Configuración chatbot" }]} active={tab} onChange={setTab} />

      {tab === "chats" ? (
        <Card className="mt-4 overflow-hidden grid grid-cols-1 lg:grid-cols-[320px_1fr_300px] h-[640px]">
          {/* list */}
          <div className="border-r border-ink-100 flex flex-col">
            <div className="p-3 border-b border-ink-100 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input placeholder="Buscar chat..." className="input pl-10 !py-2" />
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((c) => (
                <button key={c.id} onClick={() => setActive(c)}
                  className={`w-full flex gap-3 p-3 text-left border-b border-ink-50 transition ${active.id === c.id ? "bg-brand-50/60" : "hover:bg-ink-50"}`}>
                  <div className="relative"><Avatar name={c.name} tone={c.tone} size="md" />
                    {c.unread > 0 && <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-success-500 text-white text-[10px] font-bold flex items-center justify-center">{c.unread}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between"><p className="font-semibold text-ink-900 text-sm truncate">{c.name}</p><span className="text-[11px] text-ink-400">{c.time}</span></div>
                    <p className="text-xs text-ink-500 truncate">{c.last}</p>
                    <Badge tone={c.tone} className="mt-1">{c.status}</Badge>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* chat */}
          <div className="flex flex-col bg-ink-50/30">
            <div className="flex items-center gap-3 p-3 border-b border-ink-100 bg-white">
              <Avatar name={active.name} tone={active.tone} size="sm" />
              <div className="flex-1"><p className="font-semibold text-ink-900 text-sm">{active.name}</p><p className="text-xs text-success-600 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-success-500" /> en línea</p></div>
              <button onClick={() => toast("Llamando...", "info")} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><Phone className="h-4 w-4" /></button>
              <button className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><MoreVertical className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatThread.map((m, i) => (
                <div key={i} className={`flex ${m.from === "client" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${m.from === "client" ? "bg-white text-ink-800 rounded-tl-sm" : "bg-brand-600 text-white rounded-tr-sm"}`}>
                    {m.from === "bot" && <span className="flex items-center gap-1 text-[10px] font-bold text-white/70 mb-0.5"><Bot className="h-3 w-3" /> Asistente IA</span>}
                    <p>{m.text}</p>
                    <span className={`text-[10px] flex items-center gap-0.5 justify-end mt-0.5 ${m.from === "client" ? "text-ink-400" : "text-white/60"}`}>{m.time} {m.from !== "client" && <CheckCheck className="h-3 w-3" />}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* AI suggestion */}
            <div className="px-4 pb-2">
              <div className="rounded-xl bg-aqua-50 border border-aqua-100 p-2.5 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-aqua-600 shrink-0" />
                <p className="text-xs text-aqua-800 flex-1">Sugerencia IA: confirmar 2 Botellones 19 L + 1 Bolsa 7 L = {cop(22500)}</p>
                <button onClick={() => setMsg("Confirmado ✅ 2 Botellones 19 L + 1 Bolsa 7 L = $22.500. Entrega hoy 8-10am.")} className="btn-soft btn-sm">Usar</button>
              </div>
            </div>
            <div className="p-3 border-t border-ink-100 bg-white flex items-center gap-2">
              <input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Escribe un mensaje..." className="input !py-2.5" />
              <button onClick={() => { setMsg(""); toast("Mensaje enviado"); }} className="btn-primary !p-2.5"><Send className="h-4 w-4" /></button>
            </div>
          </div>

          {/* context panel */}
          <div className="border-l border-ink-100 p-4 hidden lg:block overflow-y-auto">
            <div className="text-center">
              <Avatar name={active.name} tone={active.tone} size="lg" />
              <p className="font-bold text-ink-900 mt-2">{active.name}</p>
              <p className="text-xs text-ink-400">{active.phone}</p>
            </div>
            <div className="mt-4 rounded-xl bg-success-50 border border-success-100 p-3">
              <p className="text-xs font-bold text-success-700 flex items-center gap-1"><Zap className="h-3.5 w-3.5" /> Pedido detectado</p>
              <p className="text-sm text-ink-700 mt-1">2× Botellón 19 L<br />1× Bolsa 7 L</p>
              <p className="font-bold text-ink-900 mt-1">{cop(22500)}</p>
              <button onClick={() => setConvertOpen(true)} className="btn-primary w-full mt-2 btn-sm"><ShoppingCart className="h-3.5 w-3.5" /> Convertir en pedido</button>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold uppercase text-ink-400 mb-2">Historial de compras</p>
              <div className="space-y-1.5 text-sm">
                {["PD-2039 · $188.000", "PD-2021 · $94.000", "PD-2002 · $45.000"].map((h) => (
                  <div key={h} className="flex items-center gap-2 text-ink-600"><Clock className="h-3.5 w-3.5 text-ink-400" /> {h}</div>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold uppercase text-ink-400 mb-2">Mensajes automáticos</p>
              <div className="space-y-1.5">
                {["Confirmación de pedido", "Repartidor en camino", "Recordatorio de compra"].map((m) => (
                  <button key={m} onClick={() => toast(`Enviado: "${m}"`)} className="w-full text-left chip border-ink-200 text-ink-600 hover:bg-ink-50 justify-start">{m}</button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          <Card className="p-5">
            <h3 className="font-bold text-ink-900 mb-4">Flujos de conversación</h3>
            <div className="space-y-2">
              {[["Saludo de bienvenida", true], ["Toma de pedido automática", true], ["Confirmación de entrega", true], ["Reprogramación para mañana", false], ["Cobro y link de pago", true]].map(([f, on]) => (
                <div key={f} className="flex items-center justify-between p-3 rounded-xl border border-ink-100">
                  <span className="text-sm font-medium text-ink-700">{f}</span><Toggle checked={on} onChange={() => toast(`Flujo "${f}" actualizado`)} />
                </div>
              ))}
            </div>
            <button onClick={() => toast("Nuevo flujo creado")} className="btn-soft w-full mt-3 btn-sm"><Plus className="h-4 w-4" /> Crear flujo</button>
          </Card>
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-4">Horarios de atención</h3>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Apertura</label><input type="time" className="input" defaultValue="07:00" /></div>
                <div><label className="label">Cierre</label><input type="time" className="input" defaultValue="19:00" /></div>
              </div>
              <p className="text-xs text-ink-400 mt-2">Fuera de horario la IA responde automáticamente y agenda.</p>
            </Card>
            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-3">Mensajes personalizados</h3>
              <label className="label">Mensaje de bienvenida</label>
              <textarea className="input min-h-[80px]" defaultValue="¡Hola! 👋 Bienvenido a Más Agua 💧. ¿Qué producto necesitas hoy?" />
              <button onClick={() => toast("Mensajes guardados")} className="btn-primary w-full mt-3 btn-sm">Guardar cambios</button>
            </Card>
          </div>
        </div>
      )}

      <Modal open={convertOpen} onClose={() => setConvertOpen(false)} title="Convertir en pedido" subtitle={active.name} size="sm"
        footer={<><button onClick={() => setConvertOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setConvertOpen(false); toast("Pedido creado desde WhatsApp ✅"); }} className="btn-primary"><ShoppingCart className="h-4 w-4" /> Crear pedido</button></>}>
        <div className="rounded-xl border border-ink-100 divide-y divide-ink-50">
          <div className="flex justify-between px-3 py-2 text-sm"><span>2× Botellón 19 L</span><span className="font-semibold">{cop(18000)}</span></div>
          <div className="flex justify-between px-3 py-2 text-sm"><span>1× Bolsa 7 L</span><span className="font-semibold">{cop(4500)}</span></div>
          <div className="flex justify-between px-3 py-2 text-sm font-bold"><span>Total</span><span>{cop(22500)}</span></div>
        </div>
        <p className="text-xs text-ink-400 mt-3">Se asignará automáticamente a la zona {active.name.includes("Marta") ? "Centro" : "Norte"} con franja 08:00 - 10:00.</p>
      </Modal>
    </>
  );
}
