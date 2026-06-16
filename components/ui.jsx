"use client";
import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { X, CheckCircle2, Info, AlertTriangle } from "lucide-react";

// ---------- Tones ----------
const toneMap = {
  brand: "bg-brand-50 text-brand-700",
  aqua: "bg-aqua-50 text-aqua-700",
  success: "bg-success-50 text-success-700",
  warn: "bg-warn-50 text-warn-700",
  danger: "bg-danger-50 text-danger-700",
  ink: "bg-ink-100 text-ink-600",
};
const dotMap = {
  brand: "bg-brand-500", aqua: "bg-aqua-500", success: "bg-success-500",
  warn: "bg-warn-500", danger: "bg-danger-500", ink: "bg-ink-400",
};

export function Badge({ tone = "ink", children, dot = false, className = "" }) {
  return (
    <span className={`badge ${toneMap[tone]} ${className}`}>
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotMap[tone]}`} />}
      {children}
    </span>
  );
}

export function StatusBadge({ status, map }) {
  const s = map[status] || { label: status, tone: "ink" };
  return <Badge tone={s.tone} dot>{s.label}</Badge>;
}

// ---------- Toast ----------
const ToastCtx = createContext(null);
export function useToast() {
  return useContext(ToastCtx) || (() => {});
}
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg, type = "success") => {
    const id = Math.round(performance.now() * 1000) + Math.floor(Math.random() * 1000);
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  const icons = { success: CheckCircle2, info: Info, warn: AlertTriangle };
  const colors = { success: "text-success-500", info: "text-brand-500", warn: "text-warn-500" };
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 w-80">
        {toasts.map((t) => {
          const Icon = icons[t.type] || Info;
          return (
            <div key={t.id} className="card shadow-lift px-4 py-3 flex items-start gap-3 animate-slide-in">
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${colors[t.type]}`} />
              <p className="text-sm text-ink-800 font-medium flex-1">{t.msg}</p>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}

// ---------- Modal ----------
export function Modal({ open, onClose, title, subtitle, children, size = "md", footer }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose?.(); }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  const sizes = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl", xl: "max-w-5xl" };
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative w-full ${sizes[size]} card shadow-lift animate-scale-in max-h-[90vh] flex flex-col`}>
        <div className="flex items-start justify-between px-6 py-4 border-b border-ink-100">
          <div>
            <h3 className="text-base font-bold text-ink-900">{title}</h3>
            {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
          </div>
          <button onClick={onClose} className="h-8 w-8 rounded-lg flex items-center justify-center text-ink-400 hover:bg-ink-100 hover:text-ink-700 transition">
            <X className="h-4.5 w-4.5" />
          </button>
        </div>
        <div className="px-6 py-5 overflow-y-auto">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-ink-100 flex items-center justify-end gap-2 bg-ink-50/40 rounded-b-2xl">{footer}</div>}
      </div>
    </div>
  );
}

// ---------- Card ----------
export function Card({ children, className = "", hover = false }) {
  return <div className={`card ${hover ? "card-hover" : ""} ${className}`}>{children}</div>;
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-lg font-bold text-ink-900">{title}</h2>
        {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------- KPI Card ----------
export function Kpi({ icon: Icon, label, value, delta, tone = "brand", sub }) {
  const up = delta && delta.startsWith("+");
  return (
    <Card className="p-5 card-hover" hover>
      <div className="flex items-start justify-between">
        <div className={`kpi-icon ${toneMap[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
        {delta && (
          <span className={`text-xs font-bold px-2 py-1 rounded-lg ${up ? "bg-success-50 text-success-600" : "bg-danger-50 text-danger-600"}`}>
            {delta}
          </span>
        )}
      </div>
      <p className="text-2xl font-extrabold text-ink-900 mt-4 tracking-tight">{value}</p>
      <p className="text-sm text-ink-500 mt-0.5">{label}</p>
      {sub && <p className="text-xs text-ink-400 mt-1">{sub}</p>}
    </Card>
  );
}

// ---------- Empty state ----------
export function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="h-16 w-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
        <Icon className="h-7 w-7 text-brand-500" />
      </div>
      <h3 className="text-base font-bold text-ink-900">{title}</h3>
      <p className="text-sm text-ink-500 mt-1 max-w-sm">{subtitle}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

// ---------- Progress bar ----------
export function Progress({ value, tone = "brand", className = "" }) {
  const colors = { brand: "bg-brand-500", aqua: "bg-aqua-500", success: "bg-success-500", warn: "bg-warn-500", danger: "bg-danger-500" };
  return (
    <div className={`h-2 w-full rounded-full bg-ink-100 overflow-hidden ${className}`}>
      <div className={`h-full rounded-full ${colors[tone]} transition-all duration-500`} style={{ width: `${value}%` }} />
    </div>
  );
}

// ---------- Avatar ----------
export function Avatar({ name, tone = "brand", size = "md" }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const sizes = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-12 w-12 text-base" };
  const tones = {
    brand: "bg-brand-100 text-brand-700", aqua: "bg-aqua-100 text-aqua-700",
    success: "bg-success-100 text-success-700", warn: "bg-warn-100 text-warn-700", ink: "bg-ink-200 text-ink-700",
  };
  return <div className={`rounded-full font-bold flex items-center justify-center shrink-0 ${sizes[size]} ${tones[tone]}`}>{initials}</div>;
}

// ---------- Toggle ----------
export function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange?.(!checked)}
      className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-brand-600" : "bg-ink-200"}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
    </button>
  );
}

// ---------- Tabs ----------
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex items-center gap-1 p-1 bg-ink-100/70 rounded-xl w-fit">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${active === t.id ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-700"}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
