import "./globals.css";
import { ToastProvider } from "@/components/ui";

export const metadata = {
  title: "Más Agua · Gestión integral",
  description: "Plataforma SaaS B2B para tratamiento, embotellado y distribución de agua — Ibagué, Colombia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
