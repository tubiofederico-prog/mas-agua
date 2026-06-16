"use client";
import { useState, useRef, useEffect } from "react";
import { PageHead } from "@/components/shell";
import { Card, Badge, useToast } from "@/components/ui";
import { Bars, Donut } from "@/components/charts";
import { cop } from "@/lib/data";
import { Sparkles, Send, FileBarChart, Check, TrendingUp, Factory, MapPin, Package, UserX } from "lucide-react";

const suggestions = [
  { q: "¿Qué debo producir mañana?", icon: Factory },
  { q: "¿Qué zonas tienen más pedidos?", icon: MapPin },
  { q: "¿Qué productos están por agotarse?", icon: Package },
  { q: "¿Qué clientes no compran hace +15 días?", icon: UserX },
  { q: "Optimizá las rutas de hoy", icon: TrendingUp },
];

const answers = {
  "¿Qué debo producir mañana?": {
    text: "Según los 12 pedidos confirmados y el histórico de los martes, te recomiendo producir:",
    chart: "bars",
    data: [{ name: "Botellón 19 L", value: 220 }, { name: "Bolsa 7 L", value: 480 }, { name: "PET 600 ml", value: 1100 }, { name: "Paca 300 ml", value: 80 }],
    note: "Cubre el 100% de la demanda confirmada + 15% de colchón. PET 250 ml: producir 300 u (stock crítico).",
    action: "Generar orden de producción",
  },
  "¿Qué zonas tienen más pedidos?": {
    text: "El Centro concentra el 36% de los pedidos de hoy, seguido de Zona Norte. Distribución:",
    chart: "donut",
    data: [{ name: "Centro", value: 36, color: "#1e66f0" }, { name: "Zona Norte", value: 24, color: "#06abd4" }, { name: "El Salado", value: 18, color: "#22c9ee" }, { name: "Otras", value: 22, color: "#a4eefc" }],
    note: "Sugerencia: reforzar Centro con un segundo repartidor entre 10am-12pm.",
    action: "Reasignar repartidores",
  },
  "¿Qué productos están por agotarse?": {
    text: "3 ítems requieren atención inmediata:",
    list: [["Tapas rosca azul", "1.800 u", "crítico (2 días)"], ["Botella PET 250 ml", "80 u", "crítico (1 día)"], ["Film termoencogible", "28 rollos", "bajo (5 días)"]],
    note: "Recomiendo generar orden de compra hoy a Plastiquímicos S.A.S por 8.000 tapas.",
    action: "Crear orden de compra",
  },
  "¿Qué clientes no compran hace +15 días?": {
    text: "6 clientes en riesgo de fuga. Los principales:",
    list: [["Gimnasio PowerFit", "18 días", "$72.000 promedio"], ["Familia Quintero", "22 días", "$18.000 promedio"], ["Panadería La Espiga", "16 días", "$45.000 promedio"]],
    note: "Sugiero lanzar campaña WhatsApp con 10% de descuento en la próxima recompra.",
    action: "Lanzar campaña de recuperación",
  },
  "Optimizá las rutas de hoy": {
    text: "Analicé las 4 rutas activas. Reordenando 58 paradas obtengo:",
    chart: "bars",
    data: [{ name: "Distancia", value: 66 }, { name: "Tiempo", value: 72 }, { name: "Combustible", value: 70 }, { name: "Entregas/viaje", value: 118 }],
    note: "−34% distancia, −18 min por ruta, +1 entrega por viaje. Ahorro estimado: $420.000/mes.",
    action: "Aplicar optimización",
  },
};

export default function Asistente() {
  const toast = useToast();
  const [messages, setMessages] = useState([
    { from: "ai", text: "¡Hola María! 👋 Soy tu asistente de Más Agua. Puedo analizar producción, rutas, inventario y clientes. ¿En qué te ayudo hoy?" },
  ]);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  function ask(q) {
    const ans = answers[q];
    setMessages((m) => [...m, { from: "user", text: q }, { from: "ai", ...ans, text: ans?.text || "Analizando..." }]);
  }

  return (
    <>
      <PageHead title="Asistente IA" subtitle="Inteligencia operativa para tu negocio · powered by Más Agua AI" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        <Card className="flex flex-col h-[640px]">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-ink-100">
            <div className="h-10 w-10 rounded-xl water-gradient flex items-center justify-center"><Sparkles className="h-5 w-5 text-white" /></div>
            <div className="flex-1"><p className="font-bold text-ink-900">Asistente Más Agua</p><p className="text-xs text-success-600 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-success-500" /> En línea · GPT operativo</p></div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                {m.from === "ai" && <div className="h-8 w-8 rounded-lg water-gradient flex items-center justify-center shrink-0 mr-2"><Sparkles className="h-4 w-4 text-white" /></div>}
                <div className={`max-w-[80%] ${m.from === "user" ? "bg-brand-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5" : "space-y-3"}`}>
                  <p className={`text-sm ${m.from === "ai" ? "text-ink-700" : ""}`}>{m.text}</p>
                  {m.chart === "bars" && <Card className="p-4"><Bars data={m.data} color="#1e66f0" height={200} /></Card>}
                  {m.chart === "donut" && <Card className="p-4"><Donut data={m.data} height={200} /></Card>}
                  {m.list && (
                    <Card className="p-3 divide-y divide-ink-50">
                      {m.list.map((row, k) => <div key={k} className="flex items-center justify-between py-2 text-sm"><span className="font-medium text-ink-800">{row[0]}</span><div className="flex items-center gap-2"><span className="text-ink-500">{row[1]}</span><Badge tone="warn">{row[2]}</Badge></div></div>)}
                    </Card>
                  )}
                  {m.note && <div className="rounded-xl bg-aqua-50 border border-aqua-100 p-3 text-sm text-aqua-800 flex gap-2"><Sparkles className="h-4 w-4 shrink-0 mt-0.5" /> {m.note}</div>}
                  {m.action && (
                    <div className="flex gap-2">
                      <button onClick={() => toast(`Aplicando: ${m.action} ✅`)} className="btn-primary btn-sm"><Check className="h-3.5 w-3.5" /> {m.action}</button>
                      <button onClick={() => toast("Reporte generado", "info")} className="btn-ghost btn-sm"><FileBarChart className="h-3.5 w-3.5" /> Generar reporte</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="p-4 border-t border-ink-100 flex items-center gap-2">
            <input placeholder="Pregúntale algo a tu asistente..." className="input" onKeyDown={(e) => { if (e.key === "Enter" && e.target.value) { ask(e.target.value); e.target.value = ""; } }} />
            <button onClick={() => toast("Escribe una pregunta o usa las sugerencias", "info")} className="btn-primary !p-2.5"><Send className="h-4 w-4" /></button>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-bold text-ink-900 mb-3 flex items-center gap-1.5"><Sparkles className="h-4 w-4 text-brand-500" /> Preguntas sugeridas</h3>
            <div className="space-y-2">
              {suggestions.map((s) => (
                <button key={s.q} onClick={() => ask(s.q)} className="w-full flex items-center gap-2.5 p-3 rounded-xl border border-ink-100 hover:border-brand-200 hover:bg-brand-50/40 transition text-left">
                  <s.icon className="h-4 w-4 text-brand-500 shrink-0" /><span className="text-sm text-ink-700">{s.q}</span>
                </button>
              ))}
            </div>
          </Card>
          <Card className="p-5 water-gradient text-white">
            <Sparkles className="h-6 w-6 mb-2" />
            <p className="font-bold">Insight del día</p>
            <p className="text-sm text-white/80 mt-1">Los martes vendes 23% más botellones. Anticipa producción para no quedarte sin stock.</p>
            <p className="text-xl font-extrabold mt-3">{cop(420000)}</p>
            <p className="text-xs text-white/70">ahorro potencial mensual con optimización de rutas</p>
          </Card>
        </div>
      </div>
    </>
  );
}
