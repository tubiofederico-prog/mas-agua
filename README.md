# Más Agua · Plataforma de Gestión Integral 💧

Prototipo SaaS B2B **100% visual** (sin backend, datos mockeados) para una empresa de tratamiento, embotellado y distribución de agua en Ibagué, Colombia.

## Stack
- **Next.js 14** (App Router) · **React 18**
- **TailwindCSS** (design system propio: azul profundo + celeste agua + verde éxito)
- **Recharts** (gráficos) · **lucide-react** (iconografía)

## Cómo correr
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
```
Login: cualquier credencial → botón **"Ingresar al panel"** (o "Ver demo").

## Vistas (24 rutas)
| Módulo | Ruta |
|---|---|
| Login | `/` |
| Dashboard general | `/dashboard` |
| Clientes + detalle 360° | `/clientes`, `/clientes/[id]` |
| Zonas (mapa Ibagué) | `/zonas` |
| Pedidos + wizard + timeline | `/pedidos` |
| WhatsApp IA (chat + config bot) | `/whatsapp` |
| Portal cliente (tienda + tracking) | `/portal` |
| Rutas + optimización IA | `/rutas` |
| App repartidor + flota | `/repartidor` |
| Producción (lotes/QR) | `/produccion` |
| Inventario + detalle + alertas | `/inventario`, `/inventario/alertas` |
| Pagos y cobranza | `/pagos` |
| Facturación + Alegra | `/facturacion` |
| Automatizaciones | `/automatizaciones` |
| Asistente IA | `/asistente` |
| Reportes y analítica | `/reportes` |
| Configuración | `/configuracion` |
| Usuarios y roles | `/configuracion/usuarios` |
| Catálogo de productos | `/configuracion/catalogo` |
| Demo ejecutivo | `/demo` |

## Características
- Layout SaaS: sidebar agrupado, header con buscador global (⌘K), notificaciones, perfil, breadcrumbs.
- Modales, formularios multi-paso, validaciones visuales (stock/capacidad), toasts, estados vacío/cargando/éxito.
- Mapas mock estilizados de Ibagué con pines y rutas.
- Toda acción redirige o abre su modal/vista correspondiente.

> Todos los datos son simulados (`lib/data.js`). No hay conexión real a APIs ni base de datos.
