"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, useToast, EmptyState } from "@/components/ui";
import { inventory, stockStatus } from "@/lib/data";
import { ArrowLeft, AlertTriangle, ShoppingBag, MessageCircle, CheckCircle2, Calendar, Truck } from "lucide-react";

const providers = {
  "Tapas rosca azul": "Plastiquímicos S.A.S",
  "Envase botellón vacío": "Envases del Tolima",
  "Film termoencogible": "Empaques Andina",
  "Paca bolsas 300 ml": "Producción interna",
  "Botella PET 250 ml": "Producción interna",
};

export default function Alertas() {
  const toast = useToast();
  const [resolved, setResolved] = useState([]);
  const critical = inventory.filter((i) => stockStatus(i.stock, i.min).tone !== "success" && !resolved.includes(i.id));

  return (
    <>
      <Link href="/inventario" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-800 mb-4"><ArrowLeft className="h-4 w-4" /> Volver a inventario</Link>
      <PageHead title="Alertas de reposición" subtitle="Insumos en nivel crítico o bajo con recomendación de compra automática" />

      {critical.length === 0 ? (
        <Card><EmptyState icon={CheckCircle2} title="Todo en orden" subtitle="No hay insumos que requieran reposición. ¡Buen trabajo!" action={<Link href="/inventario" className="btn-soft btn-sm">Ver inventario</Link>} /></Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {critical.map((i) => {
            const st = stockStatus(i.stock, i.min);
            const suggested = Math.max(i.min * 2 - i.stock, i.min);
            return (
              <Card key={i.id} className="p-5 card-hover" hover>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`h-10 w-10 rounded-xl flex items-center justify-center ${st.tone === "danger" ? "bg-danger-50 text-danger-600" : "bg-warn-50 text-warn-600"}`}><AlertTriangle className="h-5 w-5" /></span>
                    <div><p className="font-bold text-ink-900">{i.name}</p><p className="text-xs text-ink-400">{i.category} · {i.type}</p></div>
                  </div>
                  <Badge tone={st.tone} dot>{st.label}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  <div className="rounded-xl bg-ink-50 p-2.5"><p className="font-bold text-ink-800">{i.stock.toLocaleString("es-CO")}</p><p className="text-[11px] text-ink-400">stock actual</p></div>
                  <div className="rounded-xl bg-ink-50 p-2.5"><p className="font-bold text-ink-800">{i.min.toLocaleString("es-CO")}</p><p className="text-[11px] text-ink-400">mínimo</p></div>
                  <div className="rounded-xl bg-brand-50 p-2.5"><p className="font-bold text-brand-700">{suggested.toLocaleString("es-CO")}</p><p className="text-[11px] text-ink-400">sugerido</p></div>
                </div>
                <div className="mt-3 space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 text-ink-600"><Truck className="h-3.5 w-3.5 text-ink-400" /> Proveedor: <span className="font-semibold text-ink-800">{providers[i.name] || "Por definir"}</span></div>
                  <div className="flex items-center gap-2 text-ink-600"><Calendar className="h-3.5 w-3.5 text-ink-400" /> Agotamiento estimado: <span className="font-semibold text-danger-600">{st.tone === "danger" ? "en 2 días" : "en 5 días"}</span></div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => toast(`Orden de compra creada para ${i.name}`)} className="btn-primary btn-sm flex-1"><ShoppingBag className="h-3.5 w-3.5" /> Solicitud de compra</button>
                  <button onClick={() => toast("WhatsApp enviado al encargado de compras")} className="btn-ghost btn-sm"><MessageCircle className="h-3.5 w-3.5 text-success-600" /></button>
                  <button onClick={() => { setResolved([...resolved, i.id]); toast("Alerta marcada como resuelta"); }} className="btn-ghost btn-sm"><CheckCircle2 className="h-3.5 w-3.5" /></button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
