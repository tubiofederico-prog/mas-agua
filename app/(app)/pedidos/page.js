"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageHead } from "@/components/shell";
import { Card, Badge, StatusBadge, Modal, useToast, Kpi, EmptyState } from "@/components/ui";
import { orders, orderStatuses, clients, products, cop } from "@/lib/data";
import {
  ClipboardList, Plus, Search, Eye, Check, Route as RouteIcon, CalendarClock,
  Trash2, Minus, AlertTriangle, CheckCircle2, MapPin, CreditCard, Package, Clock, User,
} from "lucide-react";

const statusTabs = [
  { id: "todos", label: "Todos" }, { id: "nuevo", label: "Nuevos" }, { id: "confirmado", label: "Confirmados" },
  { id: "produccion", label: "Producción" }, { id: "ruta", label: "En ruta" }, { id: "entregado", label: "Entregados" },
  { id: "manana", label: "Para mañana" },
];

function PedidosInner() {
  const sp = useSearchParams();
  const toast = useToast();
  const [tab, setTab] = useState("todos");
  const [q, setQ] = useState("");
  const [newOpen, setNewOpen] = useState(false);
  const [detail, setDetail] = useState(null);

  useEffect(() => { if (sp.get("new")) setNewOpen(true); }, [sp]);

  const filtered = orders.filter((o) =>
    (tab === "todos" || o.status === tab) && o.client.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHead title="Toma de pedidos" subtitle="87 pedidos hoy · 25 pendientes de entrega"
        actions={<button onClick={() => setNewOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Nuevo pedido</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={ClipboardList} label="Pedidos hoy" value="87" tone="brand" />
        <Kpi icon={Clock} label="Pendientes" value="25" tone="warn" />
        <Kpi icon={CheckCircle2} label="Entregados" value="62" tone="success" />
        <Kpi icon={CalendarClock} label="Para mañana" value="9" tone="aqua" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-ink-100">
          <div className="flex gap-2 overflow-x-auto scrollbar-none flex-1">
            {statusTabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`chip whitespace-nowrap ${tab === t.id ? "border-brand-300 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-500 hover:bg-ink-50"}`}>{t.label}</button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar cliente..." className="input pl-10" />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={ClipboardList} title="Sin pedidos" subtitle="No hay pedidos en este estado." action={<button onClick={() => setNewOpen(true)} className="btn-primary btn-sm"><Plus className="h-4 w-4" /> Crear pedido</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50/50"><tr>
                <th className="th">Pedido</th><th className="th">Cliente</th><th className="th">Productos</th><th className="th">Peso</th>
                <th className="th">Pago</th><th className="th">Franja</th><th className="th">Repartidor</th><th className="th">Estado</th><th className="th text-right">Acciones</th>
              </tr></thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((o) => (
                  <tr key={o.id} className="row-hover cursor-pointer" onClick={() => setDetail(o)}>
                    <td className="td font-bold text-ink-900">{o.id}</td>
                    <td className="td"><p className="font-medium text-ink-800">{o.client}</p><p className="text-xs text-ink-400">{o.zone}</p></td>
                    <td className="td text-ink-500 max-w-[180px] truncate">{o.items.map((i) => `${i.q}× ${i.p}`).join(", ")}</td>
                    <td className="td">{o.weight} kg</td>
                    <td className="td"><Badge tone={o.payState === "Pagado" ? "success" : o.payState === "Pendiente" ? "warn" : "ink"}>{o.pay}</Badge></td>
                    <td className="td text-ink-500">{o.slot}</td>
                    <td className="td text-ink-500">{o.driver}</td>
                    <td className="td"><StatusBadge status={o.status} map={orderStatuses} /></td>
                    <td className="td" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setDetail(o)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600"><Eye className="h-4 w-4" /></button>
                        <button onClick={() => toast(`${o.id} confirmado`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600"><Check className="h-4 w-4" /></button>
                        <button onClick={() => toast(`${o.id} asignado a ruta`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-aqua-50 hover:text-aqua-600"><RouteIcon className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <NewOrderModal open={newOpen} onClose={() => setNewOpen(false)} />
      <OrderDetail order={detail} onClose={() => setDetail(null)} />
    </>
  );
}

function NewOrderModal({ open, onClose }) {
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [client, setClient] = useState(clients[0]);
  const [cart, setCart] = useState([{ ...products[0], qty: 2 }]);

  function addProduct(p) {
    setCart((c) => c.find((x) => x.id === p.id) ? c.map((x) => x.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...c, { ...p, qty: 1 }]);
  }
  function setQty(id, d) { setCart((c) => c.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + d) } : x)); }
  function remove(id) { setCart((c) => c.filter((x) => x.id !== id)); }

  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const weight = cart.reduce((s, x) => s + x.weightKg * x.qty, 0);
  const stockIssue = cart.find((x) => x.qty > x.stock);
  const capacityUsed = Math.round((weight / 800) * 100);

  function finish() {
    onClose(); setStep(1);
    toast("Pedido creado y confirmado ✅", "success");
  }

  return (
    <Modal open={open} onClose={onClose} title="Nuevo pedido" subtitle={`Paso ${step} de 3`} size="lg"
      footer={<>
        {step > 1 && <button onClick={() => setStep(step - 1)} className="btn-ghost">Atrás</button>}
        <div className="flex-1" />
        {step < 3
          ? <button onClick={() => setStep(step + 1)} disabled={!!stockIssue} className="btn-primary">Continuar</button>
          : <button onClick={finish} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Confirmar pedido</button>}
      </>}>
      {/* stepper */}
      <div className="flex items-center gap-2 mb-5">
        {["Cliente y productos", "Entrega y pago", "Confirmación"].map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-400"}`}>{i + 1}</div>
            <span className={`text-xs font-semibold ${step > i ? "text-ink-800" : "text-ink-400"} hidden sm:block`}>{s}</span>
            {i < 2 && <div className={`h-0.5 flex-1 rounded ${step > i + 1 ? "bg-brand-500" : "bg-ink-100"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label className="label">Cliente</label>
            <select className="input" value={client.id} onChange={(e) => setClient(clients.find((c) => c.id === e.target.value))}>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.zone}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Agregar productos</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {products.map((p) => (
                <button key={p.id} onClick={() => addProduct(p)} className="rounded-xl border border-ink-200 p-3 text-left hover:border-brand-300 hover:bg-brand-50/40 transition">
                  <div className="flex items-center justify-between"><span className="text-xl">{p.emoji}</span><Plus className="h-4 w-4 text-brand-500" /></div>
                  <p className="text-sm font-semibold text-ink-800 mt-1">{p.name}</p>
                  <p className="text-xs text-ink-400">{cop(p.price)} · stock {p.stock}</p>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-ink-100 divide-y divide-ink-50">
            {cart.map((x) => (
              <div key={x.id} className="flex items-center gap-3 p-3">
                <span className="text-xl">{x.emoji}</span>
                <div className="flex-1"><p className="text-sm font-semibold text-ink-800">{x.name}</p><p className="text-xs text-ink-400">{cop(x.price)} c/u</p></div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setQty(x.id, -1)} className="h-7 w-7 rounded-lg border border-ink-200 flex items-center justify-center text-ink-500 hover:bg-ink-50"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-8 text-center font-bold text-ink-800">{x.qty}</span>
                  <button onClick={() => setQty(x.id, 1)} className="h-7 w-7 rounded-lg border border-ink-200 flex items-center justify-center text-ink-500 hover:bg-ink-50"><Plus className="h-3.5 w-3.5" /></button>
                </div>
                <span className="w-24 text-right font-bold text-ink-900">{cop(x.price * x.qty)}</span>
                <button onClick={() => remove(x.id)} className="text-ink-300 hover:text-danger-500"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
          {/* validations */}
          <div className="space-y-2">
            {stockIssue ? (
              <div className="flex items-center gap-2 text-sm rounded-xl bg-danger-50 text-danger-700 px-3 py-2.5"><AlertTriangle className="h-4 w-4" /> Stock insuficiente para {stockIssue.name} (disponible: {stockIssue.stock})</div>
            ) : (
              <div className="flex items-center gap-2 text-sm rounded-xl bg-success-50 text-success-700 px-3 py-2.5"><CheckCircle2 className="h-4 w-4" /> Stock disponible para todos los productos</div>
            )}
            <div className={`flex items-center gap-2 text-sm rounded-xl px-3 py-2.5 ${capacityUsed > 100 ? "bg-warn-50 text-warn-700" : "bg-aqua-50 text-aqua-700"}`}>
              <Package className="h-4 w-4" /> Capacidad productiva: {capacityUsed}% {capacityUsed > 100 ? "(requiere producción adicional)" : "(OK para hoy)"}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2 flex items-center gap-3 rounded-xl bg-ink-50 p-3"><MapPin className="h-4 w-4 text-ink-400" /><div className="text-sm"><span className="font-semibold text-ink-800">{client.name}</span> · {client.address}</div></div>
          <div><label className="label">Fecha de entrega</label><input type="date" className="input" defaultValue="2026-06-16" /></div>
          <div><label className="label">Franja horaria</label><select className="input"><option>08:00 - 10:00</option><option>10:00 - 12:00</option><option>12:00 - 14:00</option><option>14:00 - 16:00</option><option>16:00 - 18:00</option></select></div>
          <div><label className="label">Método de pago</label><select className="input"><option>Efectivo (contra entrega)</option><option>Transferencia</option><option>Link de pago</option><option>Datáfono</option><option>Pasarela online</option></select></div>
          <div><label className="label">Repartidor sugerido</label><select className="input"><option>Auto-asignar por zona</option><option>Carlos Méndez</option><option>Andrés Gómez</option></select></div>
          <div className="sm:col-span-2"><label className="label">Observaciones</label><textarea className="input min-h-[70px]" placeholder="Ej: Llamar al llegar, dejar en portería..." /></div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="rounded-2xl water-gradient p-5 text-white">
            <p className="text-sm text-white/80">Total del pedido</p>
            <p className="text-3xl font-extrabold">{cop(total)}</p>
            <p className="text-sm text-white/70 mt-1">{cart.reduce((s, x) => s + x.qty, 0)} productos · {weight.toFixed(1)} kg</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-ink-100 p-3"><p className="text-xs text-ink-400 flex items-center gap-1"><User className="h-3 w-3" /> Cliente</p><p className="font-semibold text-ink-800 mt-0.5">{client.name}</p></div>
            <div className="rounded-xl border border-ink-100 p-3"><p className="text-xs text-ink-400 flex items-center gap-1"><MapPin className="h-3 w-3" /> Zona</p><p className="font-semibold text-ink-800 mt-0.5">{client.zone}</p></div>
            <div className="rounded-xl border border-ink-100 p-3"><p className="text-xs text-ink-400 flex items-center gap-1"><Clock className="h-3 w-3" /> Entrega</p><p className="font-semibold text-ink-800 mt-0.5">Hoy · 08:00 - 10:00</p></div>
            <div className="rounded-xl border border-ink-100 p-3"><p className="text-xs text-ink-400 flex items-center gap-1"><CreditCard className="h-3 w-3" /> Pago</p><p className="font-semibold text-ink-800 mt-0.5">Efectivo</p></div>
          </div>
          <div className="rounded-xl border border-ink-100 divide-y divide-ink-50">
            {cart.map((x) => <div key={x.id} className="flex justify-between px-3 py-2 text-sm"><span className="text-ink-600">{x.qty}× {x.name}</span><span className="font-semibold">{cop(x.price * x.qty)}</span></div>)}
          </div>
        </div>
      )}
    </Modal>
  );
}

function OrderDetail({ order, onClose }) {
  const toast = useToast();
  if (!order) return null;
  const timeline = [
    { label: "Pedido creado", time: "07:10", done: true },
    { label: "Confirmado", time: "07:15", done: ["confirmado", "produccion", "asignado", "ruta", "entregado"].includes(order.status) },
    { label: "En producción", time: "08:00", done: ["produccion", "asignado", "ruta", "entregado"].includes(order.status) },
    { label: "Asignado a ruta", time: "08:40", done: ["asignado", "ruta", "entregado"].includes(order.status) },
    { label: "En ruta", time: "09:10", done: ["ruta", "entregado"].includes(order.status) },
    { label: "Entregado", time: "—", done: order.status === "entregado" },
  ];
  return (
    <Modal open={!!order} onClose={onClose} title={`Pedido ${order.id}`} subtitle={`${order.client} · ${order.zone}`} size="lg"
      footer={<>
        <button onClick={() => { toast(`${order.id} reprogramado para mañana`); onClose(); }} className="btn-ghost"><CalendarClock className="h-4 w-4" /> Reprogramar</button>
        <button onClick={() => { toast(`${order.id} asignado a ruta`); onClose(); }} className="btn-soft"><RouteIcon className="h-4 w-4" /> Asignar a ruta</button>
        <button onClick={() => { toast(`${order.id} marcado como entregado ✅`); onClose(); }} className="btn-primary"><CheckCircle2 className="h-4 w-4" /> Marcar entregado</button>
      </>}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <h4 className="text-xs font-bold uppercase text-ink-400 mb-3">Línea de tiempo</h4>
          <div className="space-y-0">
            {timeline.map((t, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center ${t.done ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-300"}`}>{t.done ? <Check className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}</div>
                  {i < timeline.length - 1 && <div className={`w-0.5 h-8 ${t.done ? "bg-brand-300" : "bg-ink-100"}`} />}
                </div>
                <div className="pb-2"><p className={`text-sm font-semibold ${t.done ? "text-ink-800" : "text-ink-400"}`}>{t.label}</p><p className="text-xs text-ink-400">{t.time}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="text-xs font-bold uppercase text-ink-400 mb-2">Productos</h4>
            <div className="rounded-xl border border-ink-100 divide-y divide-ink-50">
              {order.items.map((i, k) => <div key={k} className="flex justify-between px-3 py-2 text-sm"><span className="text-ink-600">{i.q}× {i.p}</span></div>)}
              <div className="flex justify-between px-3 py-2 text-sm font-bold"><span>Total</span><span>{cop(order.total)}</span></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Peso</p><p className="font-bold text-ink-800">{order.weight} kg</p></div>
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Franja</p><p className="font-bold text-ink-800">{order.slot}</p></div>
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Pago</p><p className="font-bold text-ink-800">{order.pay}</p></div>
            <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-400">Repartidor</p><p className="font-bold text-ink-800">{order.driver}</p></div>
          </div>
          <div className="flex items-center gap-2"><Badge tone={orderStatuses[order.status].tone} dot>{orderStatuses[order.status].label}</Badge><Badge tone={order.payState === "Pagado" ? "success" : "warn"}>{order.payState}</Badge></div>
        </div>
      </div>
    </Modal>
  );
}

export default function Pedidos() {
  return <Suspense><PedidosInner /></Suspense>;
}
