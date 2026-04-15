"use client";

import { useState, useMemo } from "react";
import { useGenerations } from "@/lib/hooks/useGenerations";
import PokemonCard from "@/components/pokemon/PokemonCard";
import { motion, AnimatePresence } from "framer-motion";
import { capitalize } from "@/lib/utils/format";
import clsx from "clsx";

export default function Home() {
  const { data: generations, isLoading, isError } = useGenerations();
  const [activeGenIndex, setActiveGenIndex] = useState(0);

  // Extract sorting ID from url to ensure numeric rendering
  const activePokemonSpecies = useMemo(() => {
    if (!generations || generations.length === 0) return [];
    
    const species = generations[activeGenIndex]?.pokemon_species || [];
    
    // PokeAPI species URLs look like: "https://pokeapi.co/api/v2/pokemon-species/1/"
    return [...species].sort((a, b) => {
      const idA = parseInt(a.url.split("/").filter(Boolean).pop() || "0", 10);
      const idB = parseInt(b.url.split("/").filter(Boolean).pop() || "0", 10);
      return idA - idB;
    });
  }, [generations, activeGenIndex]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-pokedex-red border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-neutral-500 font-medium">Booting Pokédex OS...</p>
      </div>
    );
  }

  if (isError || !generations) {
    return (
      <div className="text-center min-h-[60vh] flex items-center justify-center text-red-500 text-xl font-medium">
        Failed to load network access.
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header section */}
      <section className="text-center space-y-4 pt-10">
        <motion.h1 
          className="text-4xl md:text-6xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pokedex-red to-orange-500 dark:from-pokedex-red dark:to-red-400"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Generation Dashboard
        </motion.h1>
        <motion.p 
          className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Select a generation to explore its unique species. From the classic Kanto region to the latest discoveries in Paldea!
        </motion.p>
      </section>

      {/* Generation Tabs */}
      <section>
        <div className="flex overflow-x-auto pb-4 gap-4 snap-x hide-scrollbar">
          {generations.map((gen, idx) => {
            const isActive = idx === activeGenIndex;
            return (
              <button
                key={gen.name}
                onClick={() => setActiveGenIndex(idx)}
                className={clsx(
                  "snap-center shrink-0 px-6 py-3 rounded-full font-semibold transition-all duration-300 border-2",
                  isActive 
                    ? "bg-pokedex-red text-white border-pokedex-red shadow-lg shadow-red-500/30 scale-105" 
                    : "glass-panel opacity-80 hover:opacity-100 hover:border-neutral-300 dark:hover:border-neutral-600"
                )}
              >
                {/* Format 'generation-i' to 'Generation I' */}
                {gen.name.replace("generation-", "Gen ").toUpperCase()}
                <p className="text-xs opacity-70 font-normal mt-1">
                  {capitalize(gen.main_region.name)}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pokemon Grid */}
      <section className="min-h-[50vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGenIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {activePokemonSpecies.map((species) => (
              <PokemonCard key={species.name} name={species.name} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
