"use client";
import { MapPin, Navigation, Truck } from "lucide-react";

// Mock map of Ibagué — stylized grid with zone blobs & delivery pins
export function MockMap({ pins = [], routes = false, height = 360, label = "Ibagué, Tolima" }) {
  const toneColor = {
    brand: "#1e66f0", aqua: "#06abd4", success: "#16b364", warn: "#f79009", danger: "#f04438", ink: "#6b7f99",
  };
  return (
    <div className="relative rounded-2xl overflow-hidden border border-ink-100" style={{ height }}>
      {/* base */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(135deg,#eef6ff 0%,#ecfdff 100%)",
      }} />
      {/* river */}
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <path d="M -20 60 Q 120 120 260 80 T 560 140 T 900 90" fill="none" stroke="#a4eefc" strokeWidth="22" strokeLinecap="round" opacity="0.6" />
        <path d="M 60 -20 Q 90 140 200 240 T 320 460" fill="none" stroke="#cff7fe" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
      </svg>
      {/* grid streets */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <pattern id="streets" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#bcddff" strokeWidth="1" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#streets)" />
      </svg>
      {/* route lines */}
      {routes && (
        <svg className="absolute inset-0 w-full h-full">
          <path d="M 12% 30% L 32% 44% L 50% 38% L 64% 56% L 80% 48%" fill="none" stroke="#1e66f0" strokeWidth="2.5" strokeDasharray="6 5" opacity="0.7" />
        </svg>
      )}
      {/* pins */}
      {pins.map((p, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2 group" style={{ left: `${p.lng}%`, top: `${p.lat}%` }}>
          {p.pulse && <span className="absolute inset-0 -m-1 rounded-full animate-pulse-ring" style={{ background: toneColor[p.tone || "brand"] }} />}
          <div className="relative h-7 w-7 rounded-full shadow-lift flex items-center justify-center text-white"
            style={{ background: toneColor[p.tone || "brand"] }}>
            {p.driver ? <Truck className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
          </div>
          {p.label && (
            <div className="absolute left-1/2 -translate-x-1/2 top-8 whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">
              <span className="text-[10px] font-semibold bg-ink-900 text-white px-2 py-1 rounded-md shadow">{p.label}</span>
            </div>
          )}
        </div>
      ))}
      {/* label */}
      <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1.5 flex items-center gap-1.5 shadow-card">
        <Navigation className="h-3.5 w-3.5 text-brand-600" />
        <span className="text-xs font-semibold text-ink-700">{label}</span>
      </div>
    </div>
  );
}
