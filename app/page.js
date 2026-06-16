"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/brand";
import { Droplets, Mail, Lock, ArrowRight, Eye, EyeOff, Truck, Factory, ShieldCheck, Loader2 } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("maria@masagua.co");
  const [pass, setPass] = useState("demo1234");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  function enter(e) {
    e?.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  }

  return (
    <div className="min-h-screen flex">
      {/* left form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 bg-white">
        <div className="w-full max-w-sm mx-auto">
          <Logo size="lg" />
          <div className="mt-10">
            <h1 className="text-3xl font-extrabold text-ink-900 tracking-tight">Bienvenido de nuevo</h1>
            <p className="text-ink-500 mt-2">Ingresá al panel de gestión de <span className="font-semibold text-ink-700">Más Agua</span></p>
          </div>

          <form onSubmit={enter} className="mt-8 space-y-4">
            <div>
              <label className="label">Correo electrónico</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-ink-400" />
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="input pl-11" placeholder="tu@correo.com" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label !mb-0">Contraseña</label>
                <Link href="#" className="text-xs font-semibold text-brand-600 hover:text-brand-700">¿Olvidaste tu clave?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-ink-400" />
                <input type={show ? "text" : "password"} value={pass} onChange={(e) => setPass(e.target.value)} className="input pl-11 pr-11" placeholder="••••••••" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600">
                  {show ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-ink-600 select-none cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-ink-300 text-brand-600" /> Mantener sesión iniciada
            </label>
            <button type="submit" disabled={loading} className="btn-primary w-full !py-3">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Ingresando...</> : <>Ingresar al panel <ArrowRight className="h-4 w-4" /></>}
            </button>
            <button type="button" onClick={enter} className="btn-ghost w-full !py-3">
              <Droplets className="h-4 w-4 text-aqua-500" /> Ver demo en vivo
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-ink-400">
            Prototipo visual · Datos simulados · © 2026 Más Agua · Ibagué, Colombia
          </p>
        </div>
      </div>

      {/* right hero */}
      <div className="hidden lg:flex flex-1 mesh-bg relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20">
          {[...Array(18)].map((_, i) => (
            <Droplets key={i} className="absolute text-white" style={{
              left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`,
              height: 16 + (i % 4) * 10, width: 16 + (i % 4) * 10, opacity: 0.4,
            }} />
          ))}
        </div>
        <div className="relative z-10 max-w-md text-white">
          <span className="badge bg-white/15 text-white backdrop-blur mb-6">💧 Plataforma #1 de gestión hídrica</span>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Digitaliza tu operación de agua, de la planta a la puerta.
          </h2>
          <p className="text-white/70 mt-4 text-lg">
            Pedidos, rutas, producción, inventario y pagos en un solo lugar. Con WhatsApp e IA integrados.
          </p>
          <div className="grid grid-cols-3 gap-3 mt-10">
            {[
              { icon: Truck, label: "Rutas optimizadas", v: "−34% tiempo" },
              { icon: Factory, label: "Producción", v: "+22% eficiencia" },
              { icon: ShieldCheck, label: "Facturación", v: "100% legal" },
            ].map((f) => (
              <div key={f.label} className="glass rounded-2xl p-4 border border-white/20">
                <f.icon className="h-6 w-6 text-white mb-3" />
                <p className="text-sm font-bold">{f.v}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-10 glass rounded-2xl p-4 border border-white/20">
            <div className="flex -space-x-2">
              {["bg-aqua-400", "bg-brand-400", "bg-success-500"].map((c, i) => (
                <div key={i} className={`h-9 w-9 rounded-full ${c} ring-2 ring-ink-900 flex items-center justify-center text-white text-xs font-bold`}>{["DM", "EF", "SJ"][i]}</div>
              ))}
            </div>
            <p className="text-sm text-white/80"><span className="font-bold text-white">+428 negocios</span> en Ibagué confían en Más Agua</p>
          </div>
        </div>
      </div>
    </div>
  );
}
