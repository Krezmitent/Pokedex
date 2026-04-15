"use client";

import { useEvolutionChain } from "@/lib/hooks/useEvolution";
import { flattenEvolutionChain } from "@/lib/utils/evolution";
import { capitalize } from "@/lib/utils/format";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

interface EvolutionTreeProps {
  url: string;
  currentName: string;
}

export default function EvolutionTree({ url, currentName }: EvolutionTreeProps) {
  const { data: evolution, isLoading, isError } = useEvolutionChain(url);

  if (isLoading) return <div className="text-neutral-500 animate-pulse text-sm">Loading evolutions...</div>;
  if (isError || !evolution) return <div className="text-neutral-500 text-sm">Failed to load evolutions.</div>;

  const stages = flattenEvolutionChain(evolution.chain);

  // If there's only 1 stage, pokemon does not evolve.
  if (stages.length <= 1) {
    return <p className="text-neutral-500 dark:text-neutral-400">This Pokémon does not evolve.</p>;
  }

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 justify-center overflow-x-auto p-4 hide-scrollbar">
      {stages.map((stage, stageIndex) => (
        <div key={stageIndex} className="flex items-center gap-4 md:gap-8">
          <div className="flex flex-col gap-4">
            {stage.map((node) => {
              const isCurrent = node.species.name === currentName;
              // Extract ID from species URL to fetch image easily without a new request
              const id = node.species.url.split("/").filter(Boolean).pop();
              const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

              return (
                <Link
                  key={node.species.name}
                  href={`/pokemon/${id}`}
                  className={clsx(
                    "flex flex-col items-center gap-2 p-3 rounded-xl transition-all",
                    isCurrent ? "bg-black/5 dark:bg-white/10 ring-2 ring-pokedex-red shadow-lg" : "hover:bg-black/5 dark:hover:bg-white/5 opacity-80 hover:opacity-100"
                  )}
                >
                  <div className="w-20 h-20 relative">
                    <Image
                      src={spriteUrl}
                      alt={node.species.name}
                      fill
                      className="object-contain filter drop-shadow-md"
                    />
                  </div>
                  <span className={clsx("font-semibold text-sm", isCurrent ? "text-pokedex-red dark:text-red-400" : "text-neutral-700 dark:text-neutral-300")}>
                    {capitalize(node.species.name)}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Add arrow if not the last stage */}
          {stageIndex < stages.length - 1 && (
            <div className="hidden md:flex text-neutral-300 dark:text-neutral-600">
              <ChevronRight className="w-8 h-8" />
            </div>
          )}
          {stageIndex < stages.length - 1 && (
            <div className="flex md:hidden text-neutral-300 dark:text-neutral-600 rotate-90 my-2">
              <ChevronRight className="w-6 h-6" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
