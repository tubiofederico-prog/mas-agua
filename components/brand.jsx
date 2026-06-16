import { Droplets } from "lucide-react";

export function Logo({ size = "md", light = false }) {
  const sz = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-12 w-12" }[size];
  const text = { sm: "text-base", md: "text-lg", lg: "text-2xl" }[size];
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${sz} rounded-xl water-gradient flex items-center justify-center shadow-soft relative overflow-hidden`}>
        <Droplets className="h-1/2 w-1/2 text-white relative z-10" strokeWidth={2.4} />
        <div className="absolute -bottom-2 -right-1 h-6 w-6 rounded-full bg-white/20 blur-sm" />
      </div>
      <div className="leading-none">
        <p className={`font-extrabold tracking-tight ${text} ${light ? "text-white" : "text-ink-900"}`}>
          Más<span className="text-aqua-500">Agua</span>
        </p>
        <p className={`text-[10px] font-medium ${light ? "text-white/60" : "text-ink-400"}`}>Gestión integral</p>
      </div>
    </div>
  );
}
