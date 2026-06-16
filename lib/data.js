// ============ MOCK DATA — "Más Agua" (Ibagué, Colombia) ============

export const company = {
  name: "Más Agua",
  tagline: "Agua pura, servicio puro",
  nit: "901.452.118-3",
  city: "Ibagué, Tolima",
  phone: "+57 318 442 0091",
};

export const products = [
  { id: "P1", name: "Botellón 19 L", sku: "BOT-19", price: 9000, weightKg: 19, stock: 320, min: 120, unit: "und", emoji: "🛢️", category: "Botellones", img: "from-brand-500 to-aqua-500" },
  { id: "P2", name: "Bolsa 7 L", sku: "BOL-7", price: 4500, weightKg: 7, stock: 540, min: 200, unit: "und", emoji: "💧", category: "Bolsas", img: "from-aqua-400 to-aqua-600" },
  { id: "P3", name: "Paca bolsas 300 ml", sku: "PAC-300", price: 8000, weightKg: 7.2, stock: 90, min: 100, unit: "paca", emoji: "📦", category: "Pacas", img: "from-brand-400 to-brand-600" },
  { id: "P4", name: "Botella PET 600 ml", sku: "PET-600", price: 1800, weightKg: 0.62, stock: 1240, min: 400, unit: "und", emoji: "🫙", category: "Botellas PET", img: "from-aqua-500 to-brand-500" },
  { id: "P5", name: "Botella PET 250 ml", sku: "PET-250", price: 1200, weightKg: 0.27, stock: 80, min: 300, unit: "und", emoji: "🍶", category: "Botellas PET", img: "from-aqua-300 to-aqua-500" },
];

export const inventory = [
  ...products.map((p) => ({ id: p.id, name: p.name, type: "Producto terminado", category: p.category, stock: p.stock, min: p.min, unit: p.unit, move: "Hace 2 h" })),
  { id: "I1", name: "Tapas rosca azul", type: "Insumo", category: "Tapas", stock: 1800, min: 5000, unit: "und", move: "Hace 5 h" },
  { id: "I2", name: "Preformas PET", type: "Materia prima", category: "Envases", stock: 6200, min: 4000, unit: "und", move: "Ayer" },
  { id: "I3", name: "Envase botellón vacío", type: "Envase", category: "Envases", stock: 145, min: 200, unit: "und", move: "Hace 1 h" },
  { id: "I4", name: "Etiquetas PET 600", type: "Insumo", category: "Etiquetas", stock: 3400, min: 2000, unit: "und", move: "Hace 3 h" },
  { id: "I5", name: "Film termoencogible", type: "Insumo", category: "Pacas", stock: 28, min: 40, unit: "rollo", move: "Ayer" },
  { id: "I6", name: "Sal industrial (ablandador)", type: "Materia prima", category: "Insumos", stock: 12, min: 10, unit: "bulto", move: "Hace 6 h" },
];

export function stockStatus(stock, min) {
  if (stock <= min * 0.6) return { label: "Crítico", tone: "danger" };
  if (stock <= min) return { label: "Bajo", tone: "warn" };
  return { label: "Óptimo", tone: "success" };
}

export const zones = [
  { id: "Z1", name: "Zona Norte", driver: "Carlos Méndez", clients: 84, pending: 12, capacity: 80, color: "brand" },
  { id: "Z2", name: "Centro", driver: "Andrés Gómez", clients: 132, pending: 21, capacity: 95, color: "aqua" },
  { id: "Z3", name: "Zona Sur", driver: "Julián Rojas", clients: 76, pending: 9, capacity: 60, color: "success" },
  { id: "Z4", name: "Ricaurte", driver: "Sin asignar", clients: 41, pending: 7, capacity: 40, color: "warn" },
  { id: "Z5", name: "El Salado", driver: "Wilmer Ortiz", clients: 58, pending: 14, capacity: 70, color: "brand" },
  { id: "Z6", name: "Picaleña", driver: "Diana Castro", clients: 37, pending: 5, capacity: 45, color: "aqua" },
];

export const drivers = [
  { id: "D1", name: "Carlos Méndez", zone: "Zona Norte", vehicle: "Moto carro NKR", phone: "318 442 1180", status: "En ruta", deliveries: 14, done: 9, rating: 4.8, load: 78 },
  { id: "D2", name: "Andrés Gómez", zone: "Centro", vehicle: "Camión NPR", phone: "315 770 2241", status: "En ruta", deliveries: 21, done: 12, rating: 4.6, load: 64 },
  { id: "D3", name: "Julián Rojas", zone: "Zona Sur", vehicle: "Moto carro", phone: "320 118 9930", status: "Disponible", deliveries: 9, done: 9, rating: 4.9, load: 0 },
  { id: "D4", name: "Wilmer Ortiz", zone: "El Salado", vehicle: "Camioneta Luv", phone: "311 559 0042", status: "En ruta", deliveries: 14, done: 4, rating: 4.5, load: 88 },
  { id: "D5", name: "Diana Castro", zone: "Picaleña", vehicle: "Moto carro", phone: "317 220 3318", status: "Descanso", deliveries: 5, done: 5, rating: 4.7, load: 0 },
];

export const clients = [
  { id: "C1", name: "Tienda Doña Marta", phone: "318 220 4471", address: "Cra 5 #21-14, local 2", ref: "Frente al parque", zone: "Centro", type: "Negocio", lastOrder: "Hoy", status: "Activo", lat: 30, lng: 42, orders: 142, geo: true },
  { id: "C2", name: "Restaurante El Fogón", phone: "315 661 0093", address: "Cll 19 #4-55", ref: "Esquina panadería", zone: "Centro", type: "Restaurante", lastOrder: "Ayer", status: "Activo", lat: 44, lng: 38, orders: 88, geo: true },
  { id: "C3", name: "Familia Hernández", phone: "320 447 1129", address: "Mz B casa 12, B. Jordán", ref: "Portón verde", zone: "Zona Norte", type: "Hogar", lastOrder: "Hace 3 días", status: "Activo", lat: 22, lng: 64, orders: 36, geo: true },
  { id: "C4", name: "Gimnasio PowerFit", phone: "311 008 2240", address: "Av Ambalá #44-10", ref: "Edificio gris", zone: "Zona Norte", type: "Negocio", lastOrder: "Hace 18 días", status: "En riesgo", lat: 58, lng: 70, orders: 54, geo: false },
  { id: "C5", name: "Colegio San José", phone: "318 990 1123", address: "Cll 60 #1-20, Salado", ref: "Cerca a la cancha", zone: "El Salado", type: "Institución", lastOrder: "Hoy", status: "Activo", lat: 72, lng: 30, orders: 210, geo: true },
  { id: "C6", name: "Minimarket La 14", phone: "317 552 8841", address: "Cra 14 #98-03, Ricaurte", ref: "Diagonal a la iglesia", zone: "Ricaurte", type: "Negocio", lastOrder: "Hace 5 días", status: "Activo", lat: 18, lng: 18, orders: 67, geo: true },
  { id: "C7", name: "Familia Quintero", phone: "320 771 5520", address: "Mz 7 casa 4, Picaleña", ref: "Casa de dos pisos", zone: "Picaleña", type: "Hogar", lastOrder: "Hace 22 días", status: "Inactivo", lat: 84, lng: 80, orders: 19, geo: false },
  { id: "C8", name: "Hotel Estelar Plaza", phone: "315 220 7788", address: "Cll 15 #2-30, Centro", ref: "Recepción principal", zone: "Centro", type: "Hotel", lastOrder: "Hoy", status: "Activo", lat: 50, lng: 52, orders: 320, geo: true },
];

export const orderStatuses = {
  nuevo: { label: "Nuevo", tone: "brand" },
  confirmado: { label: "Confirmado", tone: "aqua" },
  produccion: { label: "En producción", tone: "warn" },
  asignado: { label: "Asignado", tone: "brand" },
  ruta: { label: "En ruta", tone: "aqua" },
  entregado: { label: "Entregado", tone: "success" },
  manana: { label: "Para mañana", tone: "ink" },
  cancelado: { label: "Cancelado", tone: "danger" },
};

export const orders = [
  { id: "PD-2041", client: "Hotel Estelar Plaza", zone: "Centro", items: [{ p: "Botellón 19 L", q: 12 }, { p: "PET 600 ml", q: 48 }], total: 194400, weight: 257, pay: "Transferencia", payState: "Pagado", slot: "08:00 - 10:00", driver: "Andrés Gómez", status: "ruta", date: "Hoy" },
  { id: "PD-2040", client: "Colegio San José", zone: "El Salado", items: [{ p: "Botellón 19 L", q: 20 }], total: 180000, weight: 380, pay: "Efectivo", payState: "Contra entrega", slot: "10:00 - 12:00", driver: "Wilmer Ortiz", status: "asignado", date: "Hoy" },
  { id: "PD-2039", client: "Tienda Doña Marta", zone: "Centro", items: [{ p: "Bolsa 7 L", q: 24 }, { p: "Paca 300 ml", q: 10 }], total: 188000, weight: 240, pay: "Datáfono", payState: "Pagado", slot: "08:00 - 10:00", driver: "Andrés Gómez", status: "produccion", date: "Hoy" },
  { id: "PD-2038", client: "Restaurante El Fogón", zone: "Centro", items: [{ p: "Botellón 19 L", q: 6 }], total: 54000, weight: 114, pay: "Link de pago", payState: "Pendiente", slot: "12:00 - 14:00", driver: "Sin asignar", status: "confirmado", date: "Hoy" },
  { id: "PD-2037", client: "Familia Hernández", zone: "Zona Norte", items: [{ p: "Botellón 19 L", q: 2 }], total: 18000, weight: 38, pay: "Efectivo", payState: "Contra entrega", slot: "14:00 - 16:00", driver: "Carlos Méndez", status: "nuevo", date: "Hoy" },
  { id: "PD-2036", client: "Minimarket La 14", zone: "Ricaurte", items: [{ p: "PET 600 ml", q: 60 }, { p: "PET 250 ml", q: 40 }], total: 156000, weight: 48, pay: "Transferencia", payState: "Por validar", slot: "16:00 - 18:00", driver: "Sin asignar", status: "manana", date: "Mañana" },
  { id: "PD-2035", client: "Gimnasio PowerFit", zone: "Zona Norte", items: [{ p: "Botellón 19 L", q: 8 }], total: 72000, weight: 152, pay: "Efectivo", payState: "Pagado", slot: "08:00 - 10:00", driver: "Carlos Méndez", status: "entregado", date: "Hoy" },
  { id: "PD-2034", client: "Familia Quintero", zone: "Picaleña", items: [{ p: "Bolsa 7 L", q: 4 }], total: 18000, weight: 28, pay: "Efectivo", payState: "Cancelado", slot: "—", driver: "—", status: "cancelado", date: "Hoy" },
];

export const salesByMonth = [
  { m: "Ene", ventas: 38, pedidos: 420 },
  { m: "Feb", ventas: 42, pedidos: 460 },
  { m: "Mar", ventas: 47, pedidos: 510 },
  { m: "Abr", ventas: 44, pedidos: 488 },
  { m: "May", ventas: 53, pedidos: 562 },
  { m: "Jun", ventas: 61, pedidos: 640 },
  { m: "Jul", ventas: 58, pedidos: 612 },
  { m: "Ago", ventas: 66, pedidos: 701 },
  { m: "Sep", ventas: 72, pedidos: 760 },
  { m: "Oct", ventas: 69, pedidos: 735 },
  { m: "Nov", ventas: 78, pedidos: 812 },
  { m: "Dic", ventas: 91, pedidos: 940 },
];

export const topProducts = [
  { name: "Botellón 19 L", value: 42, color: "#1e66f0" },
  { name: "Bolsa 7 L", value: 23, color: "#06abd4" },
  { name: "PET 600 ml", value: 18, color: "#22c9ee" },
  { name: "Paca 300 ml", value: 11, color: "#59a6ff" },
  { name: "PET 250 ml", value: 6, color: "#a4eefc" },
];

export const production = [
  { id: "L-0912", product: "Botellón 19 L", qty: 180, hour: "06:30", resp: "Equipo A", obs: "Lote sin novedad", status: "ok" },
  { id: "L-0913", product: "Bolsa 7 L", qty: 420, hour: "08:10", resp: "Equipo A", obs: "Control microbiológico OK", status: "ok" },
  { id: "L-0914", product: "PET 600 ml", qty: 960, hour: "09:45", resp: "Equipo B", obs: "Cambio de etiqueta", status: "ok" },
  { id: "L-0915", product: "Paca 300 ml", qty: 60, hour: "11:20", resp: "Equipo B", obs: "Film bajo", status: "warn" },
];

export const payments = [
  { id: "PG-5521", client: "Hotel Estelar Plaza", order: "PD-2041", amount: 194400, method: "Transferencia", status: "Pagado", date: "Hoy 09:12" },
  { id: "PG-5520", client: "Tienda Doña Marta", order: "PD-2039", amount: 188000, method: "Datáfono", status: "Pagado", date: "Hoy 08:40" },
  { id: "PG-5519", client: "Restaurante El Fogón", order: "PD-2038", amount: 54000, method: "Link de pago", status: "Pendiente", date: "Hoy 08:05" },
  { id: "PG-5518", client: "Minimarket La 14", order: "PD-2036", amount: 156000, method: "Transferencia", status: "Por validar", date: "Hoy 07:50" },
  { id: "PG-5517", client: "Colegio San José", order: "PD-2040", amount: 180000, method: "Efectivo", status: "Contra entrega", date: "Hoy 07:30" },
  { id: "PG-5516", client: "Familia Hernández", order: "PD-2037", amount: 18000, method: "Efectivo", status: "Contra entrega", date: "Hoy 07:10" },
];

export const invoices = [
  { id: "FE-1042", client: "Hotel Estelar Plaza", nit: "830.114.221-1", amount: 194400, status: "Emitida", alegra: "Sincronizada", date: "16 Jun" },
  { id: "FE-1041", client: "Colegio San José", nit: "890.700.118-4", amount: 180000, status: "Emitida", alegra: "Sincronizada", date: "16 Jun" },
  { id: "FE-1040", client: "Tienda Doña Marta", nit: "C.C. 38.552.114", amount: 188000, status: "Pendiente", alegra: "Por sincronizar", date: "16 Jun" },
  { id: "FE-1039", client: "Minimarket La 14", nit: "901.220.553-7", amount: 156000, status: "Borrador", alegra: "—", date: "15 Jun" },
];

export const automations = [
  { id: "A1", name: "Recordatorio de recompra", channel: "WhatsApp", trigger: "7 días sin pedido", status: true, last: "Hace 2 h", runs: 1240 },
  { id: "A2", name: "Confirmación de pedido", channel: "WhatsApp", trigger: "Pedido creado", status: true, last: "Hace 5 min", runs: 8932 },
  { id: "A3", name: "Repartidor en camino", channel: "WhatsApp", trigger: "Pedido en ruta", status: true, last: "Hace 12 min", runs: 4120 },
  { id: "A4", name: "Alerta stock crítico", channel: "Interno", trigger: "Stock < mínimo", status: true, last: "Hace 1 h", runs: 318 },
  { id: "A5", name: "Reprogramado para mañana", channel: "WhatsApp", trigger: "Pedido no entregado", status: false, last: "Ayer", runs: 540 },
  { id: "A6", name: "Orden a producción", channel: "Interno", trigger: "Demanda > capacidad", status: true, last: "Hace 3 h", runs: 96 },
];

export const conversations = [
  { id: "W1", name: "Doña Marta", phone: "318 220 4471", last: "Necesito 2 botellones para hoy", time: "09:42", unread: 2, status: "Pedido detectado", avatar: "DM", tone: "success" },
  { id: "W2", name: "Restaurante El Fogón", phone: "315 661 0093", last: "¿A qué hora llega el pedido?", time: "09:30", unread: 0, status: "Atendido por IA", avatar: "EF", tone: "brand" },
  { id: "W3", name: "Familia Hernández", phone: "320 447 1129", last: "Gracias, confirmo el pedido", time: "08:58", unread: 0, status: "Confirmado", avatar: "FH", tone: "aqua" },
  { id: "W4", name: "Gimnasio PowerFit", phone: "311 008 2240", last: "¿Tienen botellón disponible?", time: "08:21", unread: 1, status: "Esperando", avatar: "PF", tone: "warn" },
];

export const chatThread = [
  { from: "client", text: "Buenos días, ¿me pueden traer agua hoy?", time: "09:38" },
  { from: "bot", text: "¡Hola Doña Marta! 👋 Claro que sí. ¿Le envío su pedido habitual de 2 botellones de 19 L?", time: "09:39" },
  { from: "client", text: "Sí, esos mismos. Y agregue una bolsa de 7 L", time: "09:41" },
  { from: "bot", text: "Perfecto ✅ 2 Botellones 19 L + 1 Bolsa 7 L = $22.500. ¿Confirmo entrega para hoy entre 8:00 y 10:00 am?", time: "09:41" },
  { from: "client", text: "Necesito 2 botellones para hoy", time: "09:42" },
];

export const notifications = [
  { id: "N1", type: "Pedido nuevo", text: "PD-2037 de Familia Hernández", time: "Hace 3 min", tone: "brand", cta: "Ver pedido", href: "/pedidos" },
  { id: "N2", type: "Stock crítico", text: "Tapas rosca azul por debajo del mínimo", time: "Hace 22 min", tone: "danger", cta: "Reponer", href: "/inventario/alertas" },
  { id: "N3", type: "Ruta retrasada", text: "Wilmer Ortiz lleva 18 min de retraso", time: "Hace 35 min", tone: "warn", cta: "Ver ruta", href: "/rutas" },
  { id: "N4", type: "Pago por validar", text: "Transferencia de Minimarket La 14", time: "Hace 1 h", tone: "aqua", cta: "Validar", href: "/pagos" },
  { id: "N5", type: "Cliente sin ubicación", text: "Gimnasio PowerFit no tiene GPS", time: "Hace 2 h", tone: "ink", cta: "Solicitar", href: "/clientes" },
];

export const routes = [
  { id: "R-01", driver: "Carlos Méndez", zone: "Zona Norte", orders: 14, weight: 412, status: "En curso", eta: "11:40", vehicle: "Moto carro NKR", progress: 64, distance: "23 km" },
  { id: "R-02", driver: "Andrés Gómez", zone: "Centro", orders: 21, weight: 690, status: "En curso", eta: "12:15", vehicle: "Camión NPR", progress: 57, distance: "31 km" },
  { id: "R-03", driver: "Wilmer Ortiz", zone: "El Salado", orders: 14, weight: 520, status: "Retrasada", eta: "13:05", vehicle: "Camioneta Luv", progress: 29, distance: "27 km" },
  { id: "R-04", driver: "Julián Rojas", zone: "Zona Sur", orders: 9, weight: 240, status: "Programada", eta: "—", vehicle: "Moto carro", progress: 0, distance: "18 km" },
];

export const users = [
  { id: "U1", name: "María Fernanda López", role: "Administrador", email: "maria@masagua.co", status: "Activo", last: "Hace 5 min" },
  { id: "U2", name: "Jorge Restrepo", role: "Gerencia", email: "jorge@masagua.co", status: "Activo", last: "Hoy 08:10" },
  { id: "U3", name: "Equipo Producción", role: "Producción", email: "produccion@masagua.co", status: "Activo", last: "Hoy 06:30" },
  { id: "U4", name: "Carlos Méndez", role: "Repartidor", email: "carlos@masagua.co", status: "Activo", last: "Hace 12 min" },
  { id: "U5", name: "Laura Ríos", role: "Ventas", email: "laura@masagua.co", status: "Activo", last: "Hoy 07:45" },
  { id: "U6", name: "Contabilidad", role: "Contabilidad", email: "conta@masagua.co", status: "Inactivo", last: "Hace 3 días" },
];

export function cop(n) {
  return "$" + n.toLocaleString("es-CO");
}
