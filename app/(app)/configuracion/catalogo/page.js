"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, Modal, useToast, Toggle, Kpi } from "@/components/ui";
import { products, stockStatus, cop } from "@/lib/data";
import { ArrowLeft, Plus, Package, Pencil, History, Power, BarChart3, DollarSign } from "lucide-react";

export default function Catalogo() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState({});

  return (
    <>
      <Link href="/configuracion" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-800 mb-4"><ArrowLeft className="h-4 w-4" /> Volver a configuración</Link>
      <PageHead title="Catálogo de productos" subtitle="Administra productos, precios y presentaciones"
        actions={<button onClick={() => setOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Crear producto</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Package} label="Productos" value={products.length} tone="brand" />
        <Kpi icon={Power} label="Activos" value={products.length} tone="success" />
        <Kpi icon={DollarSign} label="Precio promedio" value={cop(4900)} tone="aqua" />
        <Kpi icon={BarChart3} label="SKU más vendido" value="BOT-19" tone="warn" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => {
          const st = stockStatus(p.stock, p.min);
          const isOff = active[p.id] === false;
          return (
            <Card key={p.id} className="overflow-hidden card-hover" hover>
              <div className={`h-32 bg-gradient-to-br ${p.img} flex items-center justify-center text-6xl relative`}>
                {p.emoji}
                <Badge tone={isOff ? "ink" : "success"} className="absolute top-3 right-3 !bg-white/90" dot>{isOff ? "Inactivo" : "Activo"}</Badge>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div><p className="font-bold text-ink-900">{p.name}</p><p className="text-xs text-ink-400">{p.sku} · {p.category}</p></div>
                  <Toggle checked={!isOff} onChange={(v) => { setActive((a) => ({ ...a, [p.id]: v })); toast(`${p.name} ${v ? "activado" : "desactivado"}`); }} />
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                  <div className="rounded-lg bg-ink-50 p-2"><p className="font-bold text-brand-700 text-sm">{cop(p.price)}</p><p className="text-[10px] text-ink-400">precio</p></div>
                  <div className="rounded-lg bg-ink-50 p-2"><p className="font-bold text-ink-800 text-sm">{p.weightKg} kg</p><p className="text-[10px] text-ink-400">peso</p></div>
                  <div className="rounded-lg bg-ink-50 p-2"><p className="font-bold text-ink-800 text-sm">{p.stock}</p><p className="text-[10px] text-ink-400">stock</p></div>
                </div>
                <div className="mt-3"><Badge tone={st.tone} dot>{st.label}</Badge></div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => setOpen(true)} className="btn-ghost btn-sm flex-1"><Pencil className="h-3.5 w-3.5" /> Editar</button>
                  <button onClick={() => toast(`Historial de ventas de ${p.name}`, "info")} className="btn-soft btn-sm flex-1"><History className="h-3.5 w-3.5" /> Ventas</button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Crear / editar producto" size="md"
        footer={<><button onClick={() => setOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setOpen(false); toast("Producto guardado ✅"); }} className="btn-primary">Guardar producto</button></>}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2"><label className="label">Nombre</label><input className="input" placeholder="Ej: Botellón 19 L" /></div>
          <div><label className="label">SKU</label><input className="input" placeholder="BOT-19" /></div>
          <div><label className="label">Categoría</label><select className="input"><option>Botellones</option><option>Bolsas</option><option>Botellas PET</option><option>Pacas</option></select></div>
          <div><label className="label">Precio (COP)</label><input type="number" className="input" defaultValue={9000} /></div>
          <div><label className="label">Peso (kg)</label><input type="number" className="input" defaultValue={19} /></div>
          <div><label className="label">Stock inicial</label><input type="number" className="input" defaultValue={300} /></div>
          <div><label className="label">Stock mínimo</label><input type="number" className="input" defaultValue={120} /></div>
          <div className="sm:col-span-2 rounded-xl border border-dashed border-ink-200 p-4 text-center text-sm text-ink-400">📷 Arrastra una imagen del producto o haz clic para subir</div>
        </div>
      </Modal>
    </>
  );
}
