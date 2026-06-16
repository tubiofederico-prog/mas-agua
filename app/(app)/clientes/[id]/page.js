"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHead } from "@/components/shell";
import { Card, Badge, Avatar, Modal, useToast, Tabs } from "@/components/ui";
import { MockMap } from "@/components/map";
import { clients, orders, payments, products, cop } from "@/lib/data";
import {
  ArrowLeft, Phone, MapPin, MessageCircle, ShoppingCart, CalendarClock,
  Mail, Building2, Navigation, Repeat, StickyNote, Plus, CreditCard,
} from "lucide-react";

export default function ClientDetail() {
  const { id } = useParams();
  const toast = useToast();
  const c = clients.find((x) => x.id === id) || clients[0];
  const [tab, setTab] = useState("pedidos");
  const [recOpen, setRecOpen] = useState(false);
  const cOrders = orders.filter((o) => o.client === c.name).length ? orders.filter((o) => o.client === c.name) : orders.slice(0, 4);
  const cPays = payments.slice(0, 3);
  const freq = products.slice(0, 3);

  const tabs = [
    { id: "pedidos", label: "Pedidos" },
    { id: "pagos", label: "Pagos" },
    { id: "productos", label: "Productos frecuentes" },
    { id: "notas", label: "Notas internas" },
  ];

  return (
    <>
      <Link href="/clientes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-800 mb-4"><ArrowLeft className="h-4 w-4" /> Volver a clientes</Link>
      <PageHead title={c.name} subtitle={`${c.type} · ${c.zone} · Cliente desde 2023`}
        actions={<>
          <button onClick={() => toast("Abriendo chat de WhatsApp...", "info")} className="btn-ghost btn-sm !px-3 !py-2"><MessageCircle className="h-4 w-4 text-success-600" /> WhatsApp</button>
          <button onClick={() => setRecOpen(true)} className="btn-ghost btn-sm !px-3 !py-2"><Repeat className="h-4 w-4" /> Pedido recurrente</button>
          <Link href="/pedidos?new=1" className="btn-primary btn-sm !px-3 !py-2"><ShoppingCart className="h-4 w-4" /> Crear pedido</Link>
        </>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* left profile */}
        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex items-center gap-3">
              <Avatar name={c.name} tone="brand" size="lg" />
              <div>
                <p className="font-bold text-ink-900">{c.name}</p>
                <Badge tone={c.status === "Activo" ? "success" : c.status === "Inactivo" ? "danger" : "warn"} dot>{c.status}</Badge>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-ink-600"><Phone className="h-4 w-4 text-ink-400" /> {c.phone}</div>
              <div className="flex items-center gap-3 text-ink-600"><Mail className="h-4 w-4 text-ink-400" /> contacto@cliente.co</div>
              <div className="flex items-start gap-3 text-ink-600"><MapPin className="h-4 w-4 text-ink-400 mt-0.5" /> <span>{c.address}<br /><span className="text-ink-400 text-xs">{c.ref}</span></span></div>
              <div className="flex items-center gap-3 text-ink-600"><Building2 className="h-4 w-4 text-ink-400" /> {c.type}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="rounded-xl bg-brand-50 p-3 text-center"><p className="text-xl font-extrabold text-brand-700">{c.orders}</p><p className="text-xs text-ink-500">Pedidos totales</p></div>
              <div className="rounded-xl bg-success-50 p-3 text-center"><p className="text-xl font-extrabold text-success-700">{cop(c.orders * 28500)}</p><p className="text-xs text-ink-500">Facturado</p></div>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-ink-900 text-sm">Geolocalización</h3>
              <button onClick={() => toast("Solicitud de ubicación enviada por WhatsApp")} className="text-xs font-semibold text-brand-600">Actualizar</button>
            </div>
            <MockMap height={200} pins={[{ lat: c.lat, lng: c.lng, tone: "brand", pulse: true, label: c.name }]} label={c.zone} />
            <button onClick={() => toast("Abriendo navegación GPS...", "info")} className="btn-ghost w-full mt-3 btn-sm"><Navigation className="h-4 w-4" /> Cómo llegar</button>
          </Card>
        </div>

        {/* right tabs */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-5">
            <Tabs tabs={tabs} active={tab} onChange={setTab} />
            <div className="mt-5">
              {tab === "pedidos" && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead><tr><th className="th">Pedido</th><th className="th">Fecha</th><th className="th">Productos</th><th className="th">Total</th><th className="th">Estado</th></tr></thead>
                    <tbody className="divide-y divide-ink-50">
                      {cOrders.map((o) => (
                        <tr key={o.id} className="row-hover">
                          <td className="td font-bold">{o.id}</td><td className="td text-ink-500">{o.date}</td>
                          <td className="td text-ink-500">{o.items.map((i) => `${i.q}× ${i.p}`).join(", ")}</td>
                          <td className="td font-semibold">{cop(o.total)}</td>
                          <td className="td"><Badge tone="aqua">{o.status}</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {tab === "pagos" && (
                <div className="space-y-2">
                  {cPays.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl border border-ink-100">
                      <span className="h-9 w-9 rounded-lg bg-success-50 text-success-600 flex items-center justify-center"><CreditCard className="h-4 w-4" /></span>
                      <div className="flex-1"><p className="text-sm font-semibold text-ink-800">{p.method}</p><p className="text-xs text-ink-400">{p.order} · {p.date}</p></div>
                      <span className="font-bold text-ink-900">{cop(p.amount)}</span>
                      <Badge tone={p.status === "Pagado" ? "success" : "warn"}>{p.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
              {tab === "productos" && (
                <div className="grid sm:grid-cols-3 gap-3">
                  {freq.map((p) => (
                    <div key={p.id} className="rounded-xl border border-ink-100 p-4">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${p.img} flex items-center justify-center text-2xl mb-3`}>{p.emoji}</div>
                      <p className="font-semibold text-ink-900 text-sm">{p.name}</p>
                      <p className="text-xs text-ink-400">Comprado {Math.round(p.weightKg * 4)}× este año</p>
                    </div>
                  ))}
                </div>
              )}
              {tab === "notas" && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-warn-50 border border-warn-100 p-3 flex gap-3">
                    <StickyNote className="h-4 w-4 text-warn-600 mt-0.5" />
                    <div><p className="text-sm text-ink-700">Cliente prefiere entregas en la mañana. Pagar siempre de contado.</p><p className="text-xs text-ink-400 mt-1">María F. · hace 3 días</p></div>
                  </div>
                  <textarea className="input min-h-[80px]" placeholder="Agregar nota interna..." />
                  <button onClick={() => toast("Nota guardada")} className="btn-soft btn-sm"><Plus className="h-4 w-4" /> Agregar nota</button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Modal open={recOpen} onClose={() => setRecOpen(false)} title="Programar pedido recurrente" subtitle={c.name} size="md"
        footer={<><button onClick={() => setRecOpen(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { setRecOpen(false); toast("Pedido recurrente programado ✅"); }} className="btn-primary"><CalendarClock className="h-4 w-4" /> Programar</button></>}>
        <div className="space-y-4">
          <div><label className="label">Frecuencia</label><select className="input"><option>Cada semana (lunes)</option><option>Cada 15 días</option><option>Cada mes</option></select></div>
          <div><label className="label">Producto y cantidad</label>
            <div className="flex gap-2"><select className="input">{products.map((p) => <option key={p.id}>{p.name}</option>)}</select><input className="input w-24" defaultValue={2} /></div>
          </div>
          <div><label className="label">Franja horaria preferida</label><select className="input"><option>08:00 - 10:00</option><option>10:00 - 12:00</option><option>14:00 - 16:00</option></select></div>
        </div>
      </Modal>
    </>
  );
}
