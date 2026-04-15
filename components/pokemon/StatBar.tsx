"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface StatBarProps {
  label: string;
  value: number;
  max?: number;
  colorClass: string;
}

export default function StatBar({ label, value, max = 255, colorClass }: StatBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex items-center gap-4 my-2">
      <div className="w-16 font-semibold text-sm text-neutral-500 uppercase tracking-wider text-right">
        {label}
      </div>
      <div className="w-8 font-bold text-sm text-neutral-800 dark:text-neutral-200 text-right">
        {value}
      </div>
      <div className="flex-1 h-3 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden shadow-inner">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={clsx("h-full rounded-full", colorClass)}
        />
      </div>
    </div>
  );
}
