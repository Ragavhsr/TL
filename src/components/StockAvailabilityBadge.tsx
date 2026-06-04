import React, { useState, useEffect, useRef } from "react";

interface StockAvailabilityBadgeProps {
  count: number;
  unit?: string;
  className?: string;
}

export function StockAvailabilityBadge({
  count,
  unit = "",
  className = "",
}: StockAvailabilityBadgeProps) {
  const [pulse, setPulse] = useState<"up" | "down" | null>(null);
  const prevCountRef = useRef(count);

  useEffect(() => {
    if (count > prevCountRef.current) {
      setPulse("up");
      const timer = setTimeout(() => setPulse(null), 800);
      prevCountRef.current = count;
      return () => clearTimeout(timer);
    } else if (count < prevCountRef.current) {
      setPulse("down");
      setPulse("down");
      const timer = setTimeout(() => setPulse(null), 800);
      prevCountRef.current = count;
      return () => clearTimeout(timer);
    } else {
      prevCountRef.current = count;
    }
  }, [count]);

  const animClass =
    pulse === "up"
      ? "bg-emerald-500 text-white scale-110 shadow-md ring-2 ring-emerald-300 font-extrabold"
      : pulse === "down"
      ? "bg-red-500 text-white scale-90 shadow-md ring-2 ring-red-300 font-extrabold"
      : "bg-slate-100 text-slate-800 font-bold border border-slate-200/50";

  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded-lg transition-all duration-300 ease-out transform ${animClass} ${className}`}
    >
      <span className="font-mono">{count}</span>
      {unit && <span className="text-[8.5px] font-sans opacity-70 ml-1">{unit}</span>}
    </span>
  );
}
