"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { getAbilityDetail } from "@/lib/api/pokeApi";

interface AbilityTooltipProps {
  name: string;
  url: string;
  isHidden: boolean;
  typeColorClass: string;
}

export default function AbilityTooltip({ name, url, isHidden, typeColorClass }: AbilityTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Define the query but only fetch when the user hovers!
  const { data: description, isLoading } = useQuery({
    queryKey: ["ability", name],
    queryFn: () => getAbilityDetail(url),
    enabled: isHovered,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  return (
    <div 
      className="relative flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsHovered(!isHovered)} // for mobile tap
    >
      <span className="px-4 py-2 glass-panel rounded-xl font-medium flex items-center gap-2 cursor-help border border-transparent hover:border-white/30 transition-colors">
        <span className="capitalize">{name.replace(/-/g, " ")}</span>
        {isHidden && (
          <span className="text-[10px] uppercase bg-neutral-200 dark:bg-neutral-800 px-2 py-0.5 rounded-full font-bold ml-1 text-neutral-500">
            Hidden
          </span>
        )}
      </span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 md:w-80 z-50 pointer-events-none"
          >
            <div className={`p-[2px] rounded-2xl ${typeColorClass} shadow-2xl`}>
              <div className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-xl p-4 rounded-[14px]">
                <h4 className="font-bold text-sm mb-1 capitalize border-b border-neutral-200 dark:border-neutral-800 pb-1">
                  {name.replace(/-/g, " ")} {isHidden && "(Hidden Ability)"}
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {isLoading ? (
                    <span className="animate-pulse">Accessing databank...</span>
                  ) : (
                    description || "No data available."
                  )}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
