"use client";

import { useState, useMemo } from "react";
import { useDexSearchPool } from "@/lib/hooks/useSearch";
import PokemonCard from "@/components/pokemon/PokemonCard";
import { POKEMON_TYPE_COLORS } from "@/lib/utils/colors";
import { capitalize } from "@/lib/utils/format";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, SortDesc, SortAsc, Globe } from "lucide-react";
import clsx from "clsx";

export default function SearchPage() {
  const { data: searchPool, isLoading, isError } = useDexSearchPool();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedGeneration, setSelectedGeneration] = useState<number | "all">("all");
  const [sortBy, setSortBy] = useState<"id" | "name" | "stats">("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Keep pagination in mind so we don't render 1000 items at once causing browser lag
  const [visibleCount, setVisibleCount] = useState(40);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type].slice(0, 2)
    );
  };

  const filteredAndSortedPokemon = useMemo(() => {
    if (!searchPool) return [];

    let result = searchPool.filter((p) => {
      // Name or ID match
      const searchMatch =
        p.name.includes(searchQuery.toLowerCase()) ||
        String(p.id).includes(searchQuery);

      // Type match 
      const typeMatch =
        selectedTypes.length === 0 ||
        selectedTypes.every((t) => p.types.includes(t));

      // Generation match
      const genMatch = selectedGeneration === "all" || p.generation_id === selectedGeneration;

      return searchMatch && typeMatch && genMatch;
    });

    result = result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "id") comparison = a.id - b.id;
      if (sortBy === "name") comparison = a.name.localeCompare(b.name);
      if (sortBy === "stats") comparison = a.total_stat - b.total_stat;
      
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [searchPool, searchQuery, selectedTypes, selectedGeneration, sortBy, sortOrder]);

  const displayedPokemon = filteredAndSortedPokemon.slice(0, visibleCount);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-pokedex-red border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-neutral-500 font-medium tracking-wide">
          Syncing Global Pokémon Database... (1000+ entries)
        </p>
      </div>
    );
  }

  if (isError || !searchPool) {
    return <div className="text-center text-red-500 min-h-[60vh] pt-20">Failed to connect to Global Databank.</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-16">
      <section className="text-center space-y-4 pt-10">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-500 dark:from-white dark:to-neutral-400">
          Global Search Database
        </h1>
        <p className="text-neutral-500 max-w-xl mx-auto">
          Currently connected to the Global Node (Gen 1-9). Filter by Generations, dual typings, and Base Stat Totals over 1000+ species globally.
        </p>
      </section>

      <section className="glass-panel p-6 rounded-3xl space-y-6 max-w-4xl mx-auto border border-white/20 shadow-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search all 1000+ Pokémon by Name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-100 dark:bg-black/30 border border-neutral-300 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:ring-2 focus:ring-pokedex-red transition-shadow placeholder:text-neutral-400 font-medium"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
              <Globe className="w-4 h-4" /> Filter by Generation
            </h3>
            <select 
              value={selectedGeneration}
              onChange={(e) => setSelectedGeneration(e.target.value === "all" ? "all" : parseInt(e.target.value))}
              className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 focus:ring-2 focus:ring-pokedex-red outline-none shadow-sm"
            >
              <option value="all">All Generations (Global)</option>
              {Array.from({ length: 9 }).map((_, i) => (
                <option key={i + 1} value={i + 1}>Generation {i + 1}</option>
              ))}
            </select>

            <h3 className="font-semibold flex items-center gap-2 text-neutral-700 dark:text-neutral-300 pt-2">
              <Filter className="w-4 h-4" /> Filter by Type (Max 2)
            </h3>
            <div className="flex flex-wrap gap-2">
              {Object.keys(POKEMON_TYPE_COLORS).map((type) => {
                const isSelected = selectedTypes.includes(type);
                const colorData = POKEMON_TYPE_COLORS[type];
                return (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={clsx(
                      "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border",
                      isSelected 
                        ? `${colorData.bg} text-white shadow-md border-transparent scale-105` 
                        : "bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 text-neutral-500 opacity-70"
                    )}
                  >
                    {capitalize(type)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
              <SortAsc className="w-4 h-4" /> Sorting Options
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl w-full">
                {(["id", "name", "stats"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSortBy(opt)}
                    className={clsx(
                      "flex-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                      sortBy === opt ? "bg-white dark:bg-black shadow-sm text-pokedex-red" : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
                    )}
                  >
                    {opt === "stats" ? "Base Stat" : opt.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                  className="flex flex-1 justify-center items-center gap-2 px-4 py-3 glass-card rounded-xl text-sm font-semibold hover:border-pokedex-red transition-colors"
                >
                  {sortOrder === "asc" ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
                  {sortOrder === "asc" ? "Ascending Order" : "Descending Order"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-between items-center px-4">
        <h2 className="text-xl font-display font-bold text-neutral-800 dark:text-neutral-200">
          Search Results
        </h2>
        <span className="bg-pokedex-red px-4 py-1.5 rounded-full text-white text-sm font-bold shadow-sm">
          {filteredAndSortedPokemon.length} Matches Found
        </span>
      </div>

      {displayedPokemon.length > 0 ? (
        <section className="min-h-[50vh] space-y-8">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {displayedPokemon.map((pokemon) => (
                <motion.div
                  key={pokemon.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <PokemonCard name={pokemon.name} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pagination Load More */}
          {visibleCount < filteredAndSortedPokemon.length && (
            <div className="flex justify-center pt-8">
              <button 
                onClick={() => setVisibleCount(v => v + 40)}
                className="px-8 py-3 bg-neutral-200 dark:bg-neutral-800 hover:bg-pokedex-red hover:text-white dark:hover:bg-pokedex-red rounded-full font-bold transition-colors shadow-sm"
              >
                Load More Results
              </button>
            </div>
          )}
        </section>
      ) : (
        <div className="text-center py-20 text-neutral-500 font-medium">
            No Pokémon match these exact parameters in the system.
        </div>
      )}
    </div>
  );
}
