"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, Avatar, Modal, useToast, EmptyState, Kpi } from "@/components/ui";
import { clients } from "@/lib/data";
import {
  Users, Search, Plus, Filter, Eye, Pencil, ShoppingCart, MessageCircle,
  MapPin, Phone, UserCheck, UserX, Download,
} from "lucide-react";

const statusTone = { "Activo": "success", "En riesgo": "warn", "Inactivo": "danger" };
const typeTone = { Negocio: "brand", Restaurante: "aqua", Hogar: "ink", Institución: "warn", Hotel: "brand" };

export default function Clientes() {
  const toast = useToast();
  const [q, setQ] = useState("");
  const [zone, setZone] = useState("Todas");
  const [newOpen, setNewOpen] = useState(false);
  const [waClient, setWaClient] = useState(null);

  const zonesList = ["Todas", ...new Set(clients.map((c) => c.zone))];
  const filtered = clients.filter((c) =>
    (zone === "Todas" || c.zone === zone) &&
    (c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q))
  );

  return (
    <>
      <PageHead title="Clientes" subtitle="428 clientes registrados · 6 en riesgo de fuga"
        actions={<>
          <button onClick={() => toast("Exportando base de clientes a Excel...", "info")} className="btn-ghost btn-sm !px-3 !py-2"><Download className="h-4 w-4" /> Exportar</button>
          <button onClick={() => setNewOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Nuevo cliente</button>
        </>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Users} label="Total clientes" value="428" tone="brand" />
        <Kpi icon={UserCheck} label="Activos" value="396" tone="success" />
        <Kpi icon={UserX} label="En riesgo" value="6" tone="warn" sub="+15 días sin comprar" />
        <Kpi icon={MapPin} label="Sin ubicación GPS" value="11" tone="danger" />
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-ink-100">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o teléfono..." className="input pl-10" />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {zonesList.map((z) => (
              <button key={z} onClick={() => setZone(z)}
                className={`chip whitespace-nowrap ${zone === z ? "border-brand-300 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-500 hover:bg-ink-50"}`}>
                {z}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Users} title="Sin resultados" subtitle="No hay clientes que coincidan con tu búsqueda."
            action={<button onClick={() => { setQ(""); setZone("Todas"); }} className="btn-soft btn-sm">Limpiar filtros</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50/50"><tr>
                <th className="th">Cliente</th><th className="th">Teléfono</th><th className="th">Dirección</th>
                <th className="th">Zona</th><th className="th">Tipo</th><th className="th">Último pedido</th>
                <th className="th">Estado</th><th className="th text-right">Acciones</th>
              </tr></thead>
              <tbody className="divide-y divide-ink-50">
                {filtered.map((c) => (
                  <tr key={c.id} className="row-hover">
                    <td className="td">
                      <div className="flex items-center gap-3">
                        <Avatar name={c.name} tone={typeTone[c.type]} size="sm" />
                        <div>
                          <p className="font-semibold text-ink-900">{c.name}</p>
                          <p className="text-xs text-ink-400 flex items-center gap-1">{c.geo ? <><MapPin className="h-3 w-3 text-success-500" /> GPS activo</> : <><MapPin className="h-3 w-3 text-danger-500" /> Sin GPS</>}</p>
                        </div>
                      </div>
                    </td>
                    <td className="td">{c.phone}</td>
                    <td className="td max-w-[200px]"><p className="truncate">{c.address}</p><p className="text-xs text-ink-400 truncate">{c.ref}</p></td>
                    <td className="td"><Badge tone="ink">{c.zone}</Badge></td>
                    <td className="td"><Badge tone={typeTone[c.type]}>{c.type}</Badge></td>
                    <td className="td text-ink-500">{c.lastOrder}</td>
                    <td className="td"><Badge tone={statusTone[c.status]} dot>{c.status}</Badge></td>
                    <td className="td">
                      <div className="flex items-center justify-end gap-1">
                        <Link href={`/clientes/${c.id}`} title="Ver" className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600 transition"><Eye className="h-4 w-4" /></Link>
                        <Link href={`/clientes/${c.id}`} title="Editar" className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition"><Pencil className="h-4 w-4" /></Link>
                        <Link href="/pedidos?new=1" title="Crear pedido" className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600 transition"><ShoppingCart className="h-4 w-4" /></Link>
                        <button onClick={() => setWaClient(c)} title="WhatsApp" className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-success-50 hover:text-success-600 transition"><MessageCircle className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* New client modal */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Nuevo cliente" subtitle="Registra un cliente en la base de Más Agua" size="lg"
        footer={<><button onClick={() => setNewOpen(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { setNewOpen(false); toast("Cliente creado correctamente"); }} className="btn-primary">Guardar cliente</button></>}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">Nombre / Razón social</label><input className="input" placeholder="Ej: Tienda Doña Marta" /></div>
          <div><label className="label">Teléfono</label><input className="input" placeholder="318 000 0000" /></div>
          <div><label className="label">Tipo de cliente</label><select className="input"><option>Negocio</option><option>Hogar</option><option>Restaurante</option><option>Institución</option><option>Hotel</option></select></div>
          <div><label className="label">Zona</label><select className="input">{["Centro","Zona Norte","Zona Sur","Ricaurte","El Salado","Picaleña"].map(z=><option key={z}>{z}</option>)}</select></div>
          <div className="sm:col-span-2"><label className="label">Dirección</label><input className="input" placeholder="Cra 5 #21-14" /></div>
          <div className="sm:col-span-2"><label className="label">Referencia / Punto de entrega</label><input className="input" placeholder="Frente al parque, portón verde..." /></div>
        </div>
      </Modal>

      {/* WhatsApp modal */}
      <Modal open={!!waClient} onClose={() => setWaClient(null)} title="Enviar WhatsApp" subtitle={waClient ? `${waClient.name} · ${waClient.phone}` : ""} size="sm"
        footer={<><button onClick={() => setWaClient(null)} className="btn-ghost">Cerrar</button>
          <button onClick={() => { setWaClient(null); toast("Mensaje enviado por WhatsApp ✅"); }} className="btn-primary"><MessageCircle className="h-4 w-4" /> Enviar</button></>}>
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            {["Recordatorio de compra", "Promoción del mes", "Confirmar pedido"].map((t) => (
              <button key={t} className="chip border-ink-200 text-ink-600 hover:bg-ink-50">{t}</button>
            ))}
          </div>
          <textarea className="input min-h-[120px]" defaultValue={waClient ? `¡Hola ${waClient.name.split(" ")[0]}! 👋 En Más Agua tenemos tu pedido habitual listo. ¿Te lo programamos para hoy?` : ""} />
        </div>
      </Modal>
    </>
  );
}
