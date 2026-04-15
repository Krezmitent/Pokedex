"use client";

import { useState } from "react";
import { usePokemonMoves } from "@/lib/hooks/useMoves";
import { capitalize } from "@/lib/utils/format";
import { POKEMON_TYPE_COLORS } from "@/lib/utils/colors";
import { SortAsc, SortDesc } from "lucide-react";
import clsx from "clsx";

interface MovesTableProps {
  pokemonId: number;
}

type SortKey = "name" | "level" | "power" | "accuracy" | "type" | "damage_class";

export default function MovesTable({ pokemonId }: MovesTableProps) {
  const { data: movesData, isLoading, isError } = usePokemonMoves(pokemonId);
  const [activeTab, setActiveTab] = useState<"levelUp" | "machine">("levelUp");
  const [sortKey, setSortKey] = useState<SortKey>("level");
  // Default to Ascending for Level, Descending for Power
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  if (isLoading) {
    return <div className="p-8 text-center text-neutral-500 animate-pulse bg-white/30 dark:bg-black/20 rounded-3xl mt-8">Loading Combat Data...</div>;
  }

  if (isError || !movesData) {
    return <div className="p-8 text-center text-red-500 mt-8">Failed to securely download combat moves.</div>;
  }

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === "power" || key === "accuracy" ? false : true); // Numbers default desc
    }
  };

  const currentList = activeTab === "levelUp" ? movesData.levelUp : movesData.machine;

  const sortedList = [...currentList].sort((a, b) => {
    let comp = 0;
    if (sortKey === "name") comp = a.name.localeCompare(b.name);
    if (sortKey === "level") comp = a.level - b.level;
    if (sortKey === "power") comp = (a.power || 0) - (b.power || 0);
    if (sortKey === "accuracy") comp = (a.accuracy || 0) - (b.accuracy || 0);
    if (sortKey === "type") comp = a.type.localeCompare(b.type);
    if (sortKey === "damage_class") comp = a.damage_class.localeCompare(b.damage_class);

    return sortAsc ? comp : -comp;
  });

  return (
    <div className="w-full glass-panel rounded-3xl p-6 md:p-10 !mt-8 overflow-hidden relative">
      <h3 className="text-2xl font-bold font-display mb-6">Combat Movepool</h3>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 relative z-10 border-b border-neutral-200 dark:border-neutral-800 pb-4">
        <button
          onClick={() => setActiveTab("levelUp")}
          className={clsx(
            "px-6 py-2 rounded-full font-bold transition-all",
            activeTab === "levelUp" ? "bg-pokedex-red text-white shadow-md" : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
          )}
        >
          Level-Up ({movesData.levelUp.length})
        </button>
        <button
          onClick={() => setActiveTab("machine")}
          className={clsx(
            "px-6 py-2 rounded-full font-bold transition-all",
            activeTab === "machine" ? "bg-pokedex-red text-white shadow-md" : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
          )}
        >
          TM / Egg / Tutor ({movesData.machine.length})
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-800 text-sm font-bold text-neutral-500">
              <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("name")}>
                <div className="flex items-center gap-1">Move {sortKey === "name" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
              </th>
              {activeTab === "levelUp" && (
                <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("level")}>
                  <div className="flex items-center gap-1">Level {sortKey === "level" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
                </th>
              )}
              {activeTab === "machine" && (
                <th className="py-3 px-4">Method</th>
              )}
              <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("type")}>
                 <div className="flex items-center gap-1">Type {sortKey === "type" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
              </th>
              <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("damage_class")}>
                <div className="flex items-center gap-1">Class {sortKey === "damage_class" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
              </th>
              <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("power")}>
                 <div className="flex items-center gap-1">Power {sortKey === "power" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
              </th>
              <th className="py-3 px-4 cursor-pointer hover:text-pokedex-red transition-colors" onClick={() => handleSort("accuracy")}>
                 <div className="flex items-center gap-1">Acc. {sortKey === "accuracy" && (sortAsc ? <SortAsc className="w-3 h-3"/> : <SortDesc className="w-3 h-3"/>)}</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedList.map((move, i) => (
              <tr key={`${move.name}-${i}`} className="border-b border-neutral-100 dark:border-neutral-800/50 hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors">
                <td className="py-4 px-4 font-bold capitalize">{move.name.replace("-", " ")}</td>
                
                {activeTab === "levelUp" && <td className="py-4 px-4 font-mono font-medium">{move.level}</td>}
                {activeTab === "machine" && <td className="py-4 px-4 font-medium capitalize text-neutral-500">{move.method}</td>}
                
                <td className="py-4 px-4">
                  <span className={clsx("px-3 py-1 text-xs font-bold rounded-full text-white shadow-sm", POKEMON_TYPE_COLORS[move.type]?.bg)}>
                    {capitalize(move.type)}
                  </span>
                </td>
                <td className="py-4 px-4 capitalize font-medium text-sm text-neutral-600 dark:text-neutral-400">
                  {move.damage_class}
                </td>
                <td className="py-4 px-4 font-display font-semibold">{move.power || "-"}</td>
                <td className="py-4 px-4 font-display font-semibold">{move.accuracy ? `${move.accuracy}%` : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
