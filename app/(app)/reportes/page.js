"use client";
import { useState } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, Kpi, useToast } from "@/components/ui";
import { AreaTrend, Bars, Lines, Donut } from "@/components/charts";
import { salesByMonth, topProducts, zones, drivers, cop } from "@/lib/data";
import {
  BarChart3, FileDown, FileSpreadsheet, Send, TrendingUp, Package, MapPin,
  Truck, Clock, AlertTriangle, Filter,
} from "lucide-react";

const zoneSales = zones.map((z) => ({ name: z.name.replace("Zona ", ""), value: z.clients * 12 }));
const driverEff = drivers.map((d) => ({ name: d.name.split(" ")[0], value: d.rating * 20 }));
const deliveryTrend = salesByMonth.map((m) => ({ m: m.m, entregados: Math.round(m.pedidos * 0.92), reprogramados: Math.round(m.pedidos * 0.08) }));

export default function Reportes() {
  const toast = useToast();
  const [range, setRange] = useState("Mes");

  return (
    <>
      <PageHead title="Reportes y analítica" subtitle="Indicadores de negocio · datos consolidados"
        actions={<>
          <button onClick={() => toast("Exportando PDF...", "info")} className="btn-ghost btn-sm !px-3 !py-2"><FileDown className="h-4 w-4" /> PDF</button>
          <button onClick={() => toast("Exportando Excel...", "info")} className="btn-ghost btn-sm !px-3 !py-2"><FileSpreadsheet className="h-4 w-4 text-success-600" /> Excel</button>
          <button onClick={() => toast("Reporte enviado por correo ✅")} className="btn-primary btn-sm !px-3 !py-2"><Send className="h-4 w-4" /> Enviar</button>
        </>} />

      {/* filters */}
      <Card className="p-3 mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-ink-500 flex items-center gap-1.5 px-2"><Filter className="h-4 w-4" /> Filtros:</span>
        {["Hoy", "Semana", "Mes", "Trimestre", "Año"].map((r) => <button key={r} onClick={() => setRange(r)} className={`chip ${range === r ? "border-brand-300 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-500"}`}>{r}</button>)}
        <div className="w-px h-6 bg-ink-200 mx-1" />
        <select className="input !py-1.5 !w-auto text-sm"><option>Todos los productos</option><option>Botellón 19 L</option></select>
        <select className="input !py-1.5 !w-auto text-sm"><option>Todas las zonas</option><option>Centro</option></select>
        <select className="input !py-1.5 !w-auto text-sm"><option>Todos los repartidores</option></select>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Kpi icon={TrendingUp} label="Ventas del período" value={cop(61240000)} delta="+18%" tone="success" />
        <Kpi icon={Package} label="Pedidos entregados" value="2.412" delta="+12%" tone="brand" />
        <Kpi icon={Clock} label="Tiempo prom. entrega" value="14 min" delta="-22%" tone="aqua" />
        <Kpi icon={AlertTriangle} label="Quiebres de stock" value="3" delta="-2" tone="warn" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5 lg:col-span-2">
          <h3 className="font-bold text-ink-900 mb-1 flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-brand-500" /> Ventas por mes</h3>
          <p className="text-sm text-ink-500 mb-2">Millones COP</p>
          <AreaTrend data={salesByMonth} dataKey="ventas" color="#1e66f0" />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-1 flex items-center gap-1.5"><Package className="h-4 w-4 text-aqua-500" /> Ventas por producto</h3>
          <p className="text-sm text-ink-500 mb-2">Participación</p>
          <Donut data={topProducts} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-1 flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-500" /> Ventas por zona</h3>
          <p className="text-sm text-ink-500 mb-2">Unidades vendidas</p>
          <Bars data={zoneSales} color="#06abd4" />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-1 flex items-center gap-1.5"><Truck className="h-4 w-4 text-success-500" /> Entregados vs reprogramados</h3>
          <p className="text-sm text-ink-500 mb-2">Tendencia mensual</p>
          <Lines data={deliveryTrend} x="m" series={[{ key: "entregados", name: "Entregados", color: "#16b364" }, { key: "reprogramados", name: "Reprogramados", color: "#f79009" }]} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-1">Eficiencia de repartidores</h3>
          <p className="text-sm text-ink-500 mb-2">Índice de desempeño (0-100)</p>
          <Bars data={driverEff} color="#1e66f0" />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-ink-900 mb-3">Clientes recurrentes</h3>
          <div className="space-y-3">
            {[["Hotel Estelar Plaza", 320, 96], ["Colegio San José", 210, 88], ["Tienda Doña Marta", 142, 74], ["Restaurante El Fogón", 88, 60]].map(([n, p, pct]) => (
              <div key={n}>
                <div className="flex justify-between text-sm mb-1"><span className="text-ink-700 font-medium">{n}</span><span className="text-ink-500">{p} pedidos</span></div>
                <div className="h-2 rounded-full bg-ink-100 overflow-hidden"><div className="h-full rounded-full bg-brand-500" style={{ width: `${pct}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
