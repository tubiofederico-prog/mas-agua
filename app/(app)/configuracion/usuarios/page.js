"use client";
import { useState } from "react";
import Link from "next/link";
import { PageHead } from "@/components/shell";
import { Card, Badge, Avatar, Modal, useToast, Kpi } from "@/components/ui";
import { users } from "@/lib/data";
import { ArrowLeft, Plus, Users, UserCheck, Shield, Pencil, Power, Activity, Eye } from "lucide-react";

const roleTone = { "Administrador": "brand", "Gerencia": "aqua", "Producción": "warn", "Repartidor": "success", "Ventas": "brand", "Contabilidad": "ink" };
const roles = ["Administrador", "Gerencia", "Producción", "Repartidor", "Ventas", "Contabilidad"];

export default function Usuarios() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [activity, setActivity] = useState(null);

  return (
    <>
      <Link href="/configuracion" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-800 mb-4"><ArrowLeft className="h-4 w-4" /> Volver a configuración</Link>
      <PageHead title="Gestión de usuarios" subtitle="Administra accesos, roles y permisos del equipo"
        actions={<button onClick={() => setOpen(true)} className="btn-primary btn-sm !px-3 !py-2"><Plus className="h-4 w-4" /> Crear usuario</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={Users} label="Usuarios totales" value={users.length} tone="brand" />
        <Kpi icon={UserCheck} label="Activos" value={users.filter((u) => u.status === "Activo").length} tone="success" />
        <Kpi icon={Shield} label="Roles" value={roles.length} tone="aqua" />
        <Kpi icon={Activity} label="Sesiones hoy" value="4" tone="warn" />
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto"><table className="w-full">
          <thead className="bg-ink-50/50"><tr><th className="th">Usuario</th><th className="th">Rol</th><th className="th">Email</th><th className="th">Último acceso</th><th className="th">Estado</th><th className="th text-right">Acciones</th></tr></thead>
          <tbody className="divide-y divide-ink-50">
            {users.map((u) => (
              <tr key={u.id} className="row-hover">
                <td className="td"><div className="flex items-center gap-3"><Avatar name={u.name} tone={roleTone[u.role]} size="sm" /><span className="font-semibold text-ink-900">{u.name}</span></div></td>
                <td className="td"><Badge tone={roleTone[u.role]}>{u.role}</Badge></td>
                <td className="td text-ink-500">{u.email}</td>
                <td className="td text-ink-500">{u.last}</td>
                <td className="td"><Badge tone={u.status === "Activo" ? "success" : "ink"} dot>{u.status}</Badge></td>
                <td className="td"><div className="flex items-center justify-end gap-1">
                  <button onClick={() => setActivity(u)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-brand-50 hover:text-brand-600"><Eye className="h-4 w-4" /></button>
                  <button onClick={() => setOpen(true)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => toast(`${u.name} ${u.status === "Activo" ? "desactivado" : "activado"}`)} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-danger-50 hover:text-danger-600"><Power className="h-4 w-4" /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Crear / editar usuario" subtitle="Configura acceso y permisos" size="md"
        footer={<><button onClick={() => setOpen(false)} className="btn-ghost">Cancelar</button><button onClick={() => { setOpen(false); toast("Usuario guardado ✅"); }} className="btn-primary">Guardar usuario</button></>}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="label">Nombre completo</label><input className="input" placeholder="Ej: Laura Ríos" /></div>
          <div><label className="label">Email</label><input className="input" placeholder="laura@masagua.co" /></div>
          <div><label className="label">Rol</label><select className="input">{roles.map((r) => <option key={r}>{r}</option>)}</select></div>
          <div><label className="label">Estado</label><select className="input"><option>Activo</option><option>Inactivo</option></select></div>
          <div className="sm:col-span-2"><label className="label flex items-center gap-1"><Shield className="h-3.5 w-3.5" /> Permisos</label>
            <div className="grid grid-cols-2 gap-2">{["Ver dashboard", "Gestionar pedidos", "Editar inventario", "Ver finanzas", "Configurar sistema", "Gestionar rutas"].map((p, i) => <label key={p} className="flex items-center gap-2 text-sm text-ink-600"><input type="checkbox" defaultChecked={i < 3} className="rounded text-brand-600" /> {p}</label>)}</div>
          </div>
        </div>
      </Modal>

      <Modal open={!!activity} onClose={() => setActivity(null)} title="Actividad del usuario" subtitle={activity?.name} size="sm"
        footer={<button onClick={() => setActivity(null)} className="btn-ghost">Cerrar</button>}>
        <div className="space-y-2">
          {[["Inició sesión", "Hace 5 min"], ["Creó pedido PD-2041", "Hace 1 h"], ["Editó cliente Hotel Estelar", "Hace 2 h"], ["Exportó reporte de ventas", "Ayer"], ["Sincronizó Alegra", "Ayer"]].map(([a, t], i) => (
            <div key={i} className="flex items-center gap-3 text-sm"><span className="h-7 w-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center"><Activity className="h-3.5 w-3.5" /></span><span className="flex-1 text-ink-700">{a}</span><span className="text-xs text-ink-400">{t}</span></div>
          ))}
        </div>
      </Modal>
    </>
  );
}
