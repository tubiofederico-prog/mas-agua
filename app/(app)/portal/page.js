"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Tabs, useToast, Progress } from "@/components/ui";
import { Logo } from "@/components/brand";
import { MockMap } from "@/components/map";
import { products, cop } from "@/lib/data";
import {
  ShoppingCart, Plus, Minus, MapPin, Navigation, CalendarClock, CreditCard,
  CheckCircle2, Truck, Phone, Star, Clock, Package, ArrowRight,
} from "lucide-react";

export default function Portal() {
  const toast = useToast();
  const [tab, setTab] = useState("tienda");
  const [cart, setCart] = useState({});
  const [step, setStep] = useState(0); // 0 shop, 1 checkout, 2 success

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const sub = (id) => setCart((c) => { const n = { ...c }; n[id] = Math.max(0, (n[id] || 0) - 1); if (!n[id]) delete n[id]; return n; });
  const items = Object.entries(cart).map(([id, q]) => ({ ...products.find((p) => p.id === id), q }));
  const total = items.reduce((s, x) => s + x.price * x.q, 0);
  const count = items.reduce((s, x) => s + x.q, 0);

  return (
    <>
      <PageHead title="Portal Cliente" subtitle="Vista pública simulada · así compran tus clientes en masagua.co"
        actions={<Tabs tabs={[{ id: "tienda", label: "Tienda" }, { id: "seguimiento", label: "Seguimiento" }, { id: "historial", label: "Mi historial" }]} active={tab} onChange={(t) => { setTab(t); setStep(0); }} />} />

      <div className="rounded-2xl border border-ink-100 bg-white overflow-hidden shadow-card">
        {/* storefront topbar */}
        <div className="h-14 px-5 flex items-center justify-between border-b border-ink-100 bg-white">
          <Logo size="sm" />
          <div className="flex items-center gap-4 text-sm text-ink-500">
            <span className="hidden sm:flex items-center gap-1"><Phone className="h-4 w-4" /> 318 442 0091</span>
            <span className="flex items-center gap-1 font-semibold text-ink-700"><ShoppingCart className="h-4 w-4" /> {count}</span>
          </div>
        </div>

        {tab === "tienda" && step === 0 && (
          <div className="p-5 sm:p-8">
            {/* hero */}
            <div className="rounded-2xl water-gradient p-6 sm:p-8 text-white relative overflow-hidden mb-6">
              <div className="absolute -right-6 -bottom-6 text-[120px] opacity-20">💧</div>
              <span className="badge bg-white/20 text-white">Envío gratis en pedidos +$30.000</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">Agua pura, a la puerta de tu casa</h2>
              <p className="text-white/80 mt-1">Pide en minutos. Entrega el mismo día en Ibagué.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {products.map((p) => (
                  <Card key={p.id} className="p-4 card-hover" hover>
                    <div className={`h-28 rounded-xl bg-gradient-to-br ${p.img} flex items-center justify-center text-5xl mb-3`}>{p.emoji}</div>
                    <p className="font-bold text-ink-900 text-sm">{p.name}</p>
                    <p className="text-xs text-ink-400">{p.weightKg} kg</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-extrabold text-brand-700">{cop(p.price)}</span>
                      {cart[p.id] ? (
                        <div className="flex items-center gap-1.5">
                          <button onClick={() => sub(p.id)} className="h-7 w-7 rounded-lg bg-ink-100 flex items-center justify-center"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="w-5 text-center font-bold">{cart[p.id]}</span>
                          <button onClick={() => add(p.id)} className="h-7 w-7 rounded-lg bg-brand-600 text-white flex items-center justify-center"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                      ) : (
                        <button onClick={() => add(p.id)} className="btn-primary btn-sm"><Plus className="h-3.5 w-3.5" /> Agregar</button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
              {/* cart */}
              <Card className="p-5 h-fit sticky top-20">
                <h3 className="font-bold text-ink-900 flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Tu carrito</h3>
                {items.length === 0 ? (
                  <p className="text-sm text-ink-400 py-8 text-center">Tu carrito está vacío</p>
                ) : (
                  <>
                    <div className="mt-3 space-y-2 divide-y divide-ink-50">
                      {items.map((x) => (
                        <div key={x.id} className="flex items-center gap-2 pt-2 text-sm first:pt-0">
                          <span className="text-lg">{x.emoji}</span>
                          <div className="flex-1"><p className="font-medium text-ink-800">{x.name}</p><p className="text-xs text-ink-400">{x.q} × {cop(x.price)}</p></div>
                          <span className="font-semibold">{cop(x.price * x.q)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between mt-4 pt-3 border-t border-ink-100"><span className="font-bold text-ink-900">Total</span><span className="font-extrabold text-brand-700">{cop(total)}</span></div>
                    <button onClick={() => setStep(1)} className="btn-primary w-full mt-3">Continuar <ArrowRight className="h-4 w-4" /></button>
                  </>
                )}
              </Card>
            </div>
          </div>
        )}

        {tab === "tienda" && step === 1 && (
          <div className="p-5 sm:p-8 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold text-ink-900 mb-5">Finalizar pedido</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className="label flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Dirección de entrega</label><input className="input" placeholder="Cra 5 #21-14, Centro" /></div>
              <button onClick={() => toast("Ubicación compartida 📍")} className="btn-ghost sm:col-span-2"><Navigation className="h-4 w-4 text-brand-600" /> Compartir mi ubicación actual</button>
              <div><label className="label flex items-center gap-1"><CalendarClock className="h-3.5 w-3.5" /> Fecha</label><input type="date" className="input" defaultValue="2026-06-16" /></div>
              <div><label className="label">Franja horaria</label><select className="input"><option>08:00 - 10:00</option><option>10:00 - 12:00</option><option>14:00 - 16:00</option></select></div>
              <div className="sm:col-span-2"><label className="label flex items-center gap-1"><CreditCard className="h-3.5 w-3.5" /> Método de pago</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Efectivo", "Transferencia", "Tarjeta", "PSE"].map((m, i) => (
                    <label key={m} className="chip border-ink-200 text-ink-600 hover:bg-ink-50 cursor-pointer justify-center"><input type="radio" name="pay" defaultChecked={i === 0} className="hidden peer" />{m}</label>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-ink-50 p-4 mt-5 flex justify-between"><span className="font-bold">Total a pagar</span><span className="font-extrabold text-brand-700 text-lg">{cop(total || 22500)}</span></div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setStep(0)} className="btn-ghost">Volver</button>
              <button onClick={() => { setStep(2); }} className="btn-primary flex-1"><CheckCircle2 className="h-4 w-4" /> Confirmar pedido</button>
            </div>
          </div>
        )}

        {tab === "tienda" && step === 2 && (
          <div className="p-8 text-center max-w-md mx-auto">
            <div className="h-20 w-20 rounded-full bg-success-100 flex items-center justify-center mx-auto animate-scale-in"><CheckCircle2 className="h-10 w-10 text-success-600" /></div>
            <h2 className="text-2xl font-extrabold text-ink-900 mt-5">¡Pedido confirmado! 🎉</h2>
            <p className="text-ink-500 mt-1">Tu pedido <span className="font-bold text-ink-800">#PD-2042</span> fue recibido. Te avisaremos cuando el repartidor salga.</p>
            <div className="rounded-xl border border-ink-100 p-4 mt-5 text-left text-sm space-y-2">
              <div className="flex justify-between"><span className="text-ink-400">Entrega estimada</span><span className="font-semibold">Hoy · 08:00 - 10:00</span></div>
              <div className="flex justify-between"><span className="text-ink-400">Total</span><span className="font-semibold">{cop(total || 22500)}</span></div>
              <div className="flex justify-between"><span className="text-ink-400">Pago</span><span className="font-semibold">Efectivo contra entrega</span></div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => { setStep(0); setCart({}); }} className="btn-ghost flex-1">Volver a la tienda</button>
              <button onClick={() => setTab("seguimiento")} className="btn-primary flex-1"><Truck className="h-4 w-4" /> Seguir pedido</button>
            </div>
          </div>
        )}

        {tab === "seguimiento" && (
          <div className="p-5 sm:p-8 grid lg:grid-cols-2 gap-6">
            <div>
              <Badge tone="aqua" dot>En camino</Badge>
              <h2 className="text-xl font-bold text-ink-900 mt-2">Pedido #PD-2041</h2>
              <p className="text-sm text-ink-500">Llega en aprox. <span className="font-semibold text-ink-800">12 minutos</span></p>
              <div className="rounded-xl border border-ink-100 p-4 mt-4 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold">AG</div>
                <div className="flex-1"><p className="font-semibold text-ink-800">Andrés Gómez</p><p className="text-xs text-ink-400 flex items-center gap-1"><Star className="h-3 w-3 text-warn-500 fill-warn-500" /> 4.6 · Camión NPR</p></div>
                <button onClick={() => toast("Llamando al repartidor...", "info")} className="btn-soft btn-sm"><Phone className="h-4 w-4" /> Llamar</button>
              </div>
              <div className="mt-5 space-y-0">
                {[["Pedido confirmado", true], ["En preparación", true], ["Repartidor en camino", true], ["Entregado", false]].map(([s, done], i, arr) => (
                  <div key={s} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center ${done ? "bg-brand-600 text-white" : "bg-ink-100 text-ink-300"}`}>{done ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}</div>
                      {i < arr.length - 1 && <div className={`w-0.5 h-8 ${done ? "bg-brand-300" : "bg-ink-100"}`} />}
                    </div>
                    <p className={`text-sm font-semibold pb-2 ${done ? "text-ink-800" : "text-ink-400"}`}>{s}</p>
                  </div>
                ))}
              </div>
            </div>
            <MockMap height={400} routes pins={[{ lat: 50, lng: 52, tone: "brand", label: "Tu ubicación" }, { lat: 40, lng: 30, tone: "success", driver: true, pulse: true, label: "Andrés (repartidor)" }]} />
          </div>
        )}

        {tab === "historial" && (
          <div className="p-5 sm:p-8">
            <h2 className="text-lg font-bold text-ink-900 mb-4">Mis compras</h2>
            <div className="space-y-2">
              {[["PD-2041", "Hoy", 194400, "En camino", "aqua"], ["PD-2039", "Ayer", 188000, "Entregado", "success"], ["PD-2021", "10 jun", 94000, "Entregado", "success"], ["PD-2002", "2 jun", 45000, "Entregado", "success"]].map(([id, date, amt, st, tone]) => (
                <Card key={id} className="p-4 flex items-center gap-4 card-hover" hover>
                  <span className="h-10 w-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center"><Package className="h-5 w-5" /></span>
                  <div className="flex-1"><p className="font-bold text-ink-900">{id}</p><p className="text-xs text-ink-400">{date}</p></div>
                  <span className="font-bold text-ink-800">{cop(amt)}</span>
                  <Badge tone={tone} dot>{st}</Badge>
                  <button onClick={() => toast("Repitiendo pedido...")} className="btn-ghost btn-sm">Repetir</button>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
