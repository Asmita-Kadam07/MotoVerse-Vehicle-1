import { motion } from "framer-motion";

interface GaugeProps {
  value: number;
  max?: number;
  label: string;
  unit: string;
  color?: string;
}

export function Gauge({ value, max = 100, label, unit, color = "currentColor" }: GaugeProps) {
  const percentage = Math.min(Math.max(value, 0), max) / max;
  const circumference = 2 * Math.PI * 40; // Radius 40
  const strokeDashoffset = circumference - percentage * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-24 h-24">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            className="text-muted stroke-current"
            strokeWidth="8"
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
          />
          {/* Progress Circle */}
          <motion.circle
            className="stroke-current"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
            style={{ strokeDasharray: circumference, strokeDashoffset }}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-bold leading-none">{value}</span>
          <span className="text-[10px] text-muted-foreground uppercase">{unit}</span>
        </div>
      </div>
      <span className="mt-2 text-xs font-medium text-muted-foreground">{label}</span>
    </div>
  );
}
