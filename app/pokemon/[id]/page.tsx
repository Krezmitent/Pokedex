"use client";

import { usePokemon, usePokemonSpecies } from "@/lib/hooks/usePokemon";
import { capitalize, formatPokemonId, getEnglishFlavorText } from "@/lib/utils/format";
import { getPokemonGradient, POKEMON_TYPE_COLORS } from "@/lib/utils/colors";
import { useSprite } from "@/lib/contexts/SpriteContext";
import { motion } from "framer-motion";
import { MoveLeft, Cuboid, Image as ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { use } from "react";
import clsx from "clsx";
import StatBar from "@/components/pokemon/StatBar";
import EvolutionTree from "@/components/pokemon/EvolutionTree";
import AbilityTooltip from "@/components/pokemon/AbilityTooltip";
import MovesTable from "@/components/pokemon/MovesTable";

// Stat standard mappings
const STAT_MAPPING: Record<string, string> = {
  hp: "HP",
  attack: "ATK",
  defense: "DEF",
  "special-attack": "SATK",
  "special-defense": "SDEF",
  speed: "SPD",
};

export default function PokemonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { is3D, toggle3D, isAnimated3D, toggleAnimated3D } = useSprite();

  const { data: pokemon, isLoading: isPokemonLoading } = usePokemon(id);
  const { data: species, isLoading: isSpeciesLoading } = usePokemonSpecies(id);

  if (isPokemonLoading || isSpeciesLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-16 h-16 border-4 border-pokedex-red border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-neutral-500 font-medium">Decrypting Data...</p>
      </div>
    );
  }

  if (!pokemon || !species) {
    return (
      <div className="text-center min-h-[60vh] flex flex-col items-center justify-center text-neutral-500">
        <h2 className="text-xl font-medium text-red-500 mb-4">Error 404: Pokémon Not Found in Database</h2>
        <button onClick={() => router.back()} className="px-6 py-2 bg-neutral-200 dark:bg-neutral-800 rounded-full font-medium">
          Return to Database
        </button>
      </div>
    );
  }

  const primaryType = pokemon.types[0].type.name;
  const typeColorHexClass = POKEMON_TYPE_COLORS[primaryType]?.bg || "bg-neutral-500";
  const gradient = getPokemonGradient(primaryType);
  
  let spriteUrl = pokemon.sprites.other["official-artwork"].front_default;
  if (is3D) {
    if (isAnimated3D && pokemon.sprites.other?.showdown?.front_default) {
      spriteUrl = pokemon.sprites.other.showdown.front_default;
    } else if (!isAnimated3D && pokemon.sprites.other?.home?.front_default) {
      spriteUrl = pokemon.sprites.other.home.front_default;
    }
  }
  
  const flavorText = getEnglishFlavorText(species.flavor_text_entries);

  // Animation variants
  const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div className="pb-16">
      {/* Back Button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 mb-6 px-4 py-2 glass-panel w-max rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
      >
        <MoveLeft className="w-5 h-5" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Image Area */}
        <motion.div 
          className={clsx("relative rounded-3xl overflow-hidden shadow-2xl p-8 flex items-center justify-center min-h-[400px] border border-white/20", "bg-gradient-to-br", gradient)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Large background text for ID */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[10rem] font-display font-extrabold text-white/20 select-none pointer-events-none">
            {formatPokemonId(pokemon.id).replace('#', '')}
          </div>

          <motion.img 
            src={spriteUrl} 
            alt={pokemon.name}
            className="w-full max-w-[350px] relative z-10 filter drop-shadow-2xl"
            initial={{ y: 20, rotate: -5 }}
            animate={{ y: [0, -10, 0], rotate: 0 }}
            transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 0.5 } }}
          />

          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10">
            <div className="flex gap-2">
              {pokemon.types.map((t) => (
                <div key={t.type.name} className={clsx("px-4 py-1.5 rounded-full text-sm font-bold text-white shadow-sm backdrop-blur-md bg-white/30", POKEMON_TYPE_COLORS[t.type.name]?.shadow)}>
                  {capitalize(t.type.name)}
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-1 items-end">
                <button 
                  onClick={toggle3D}
                  className="flex items-center gap-1 bg-black/20 hover:bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full transition-colors text-white text-xs font-bold shadow-sm border border-white/20"
                  title="Toggle 3D View"
                >
                  {is3D ? <Cuboid className="w-3.5 h-3.5" /> : <ImageIcon className="w-3.5 h-3.5" />}
                  {is3D ? "3D ON" : "2D ON"}
                </button>
                {is3D && (
                  <button 
                    onClick={toggleAnimated3D}
                    className="flex items-center gap-1 bg-black/20 hover:bg-black/40 backdrop-blur-md px-3 py-1 rounded-full transition-colors text-white/80 text-[10px] font-bold shadow-sm border border-white/10"
                    title="Toggle Static HD / Retro Animated"
                  >
                    {isAnimated3D ? "Retro Animated" : "HD Static"}
                  </button>
                )}
              </div>
              <div className="font-display font-bold text-2xl text-white/90 drop-shadow-sm ml-2">
                {formatPokemonId(pokemon.id)}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Details Area */}
        <div className="space-y-8">
          <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-2">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-5xl md:text-6xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-400 capitalize drop-shadow-sm">
                {pokemon.name}
              </h1>
              {species.is_legendary && (
                <span className="px-3 py-1 bg-yellow-400/20 text-yellow-600 dark:text-yellow-400 border border-yellow-400/50 rounded-full font-bold text-sm tracking-widest uppercase shadow-sm flex items-center gap-1">
                  Legendary
                </span>
              )}
              {species.is_mythical && (
                <span className="px-3 py-1 bg-pink-400/20 text-pink-600 dark:text-pink-400 border border-pink-400/50 rounded-full font-bold text-sm tracking-widest uppercase shadow-sm flex items-center gap-1">
                  Mythical
                </span>
              )}
            </div>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 font-medium italic">
              {species.genera.find((g) => g.language.name === "en")?.genus || "Unknown Pokémon"}
            </p>
          </motion.div>

          {/* Flavor Text */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
            <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 glass-card p-6 rounded-2xl">
              &quot;{flavorText}&quot;
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="glass-panel p-4 rounded-2xl text-center">
              <span className="text-sm text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Height</span>
              <span className="text-xl font-bold font-display">{pokemon.height / 10} m</span>
            </motion.div>
            <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }} className="glass-panel p-4 rounded-2xl text-center">
              <span className="text-sm text-neutral-500 font-semibold uppercase tracking-wider block mb-1">Weight</span>
              <span className="text-xl font-bold font-display">{pokemon.weight / 10} kg</span>
            </motion.div>
          </div>

          {/* Abilities */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.3 }} className="relative z-20">
            <h3 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <span className={clsx("w-3 h-3 rounded-full", typeColorHexClass)}></span> Abilities
            </h3>
            <div className="flex flex-wrap gap-3">
              {pokemon.abilities.map((a) => (
                <AbilityTooltip 
                  key={a.ability.name}
                  name={a.ability.name}
                  url={a.ability.url}
                  isHidden={a.is_hidden}
                  typeColorClass={typeColorHexClass}
                />
              ))}
            </div>
          </motion.div>

          {/* Base Stats */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }}>
            <h3 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
              <span className={clsx("w-3 h-3 rounded-full", typeColorHexClass)}></span> Base Stats
            </h3>
            <div className="glass-card p-4 md:p-6 rounded-3xl">
              {pokemon.stats.map((s) => (
                <StatBar 
                  key={s.stat.name} 
                  label={STAT_MAPPING[s.stat.name] || s.stat.name} 
                  value={s.base_stat} 
                  colorClass={typeColorHexClass} 
                />
              ))}
              {/* Total Row */}
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <div className="w-16 font-extrabold text-sm text-neutral-900 dark:text-white uppercase tracking-wider text-right">
                  TOTAL
                </div>
                <div className="w-8 font-extrabold text-sm text-neutral-900 dark:text-white text-right">
                  {pokemon.stats.reduce((acc, sum) => acc + sum.base_stat, 0)}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Evolution Chain Section */}
      {species.evolution_chain?.url && (
        <motion.div 
          className="mt-16 w-full glass-panel rounded-3xl p-6 md:p-10"
          variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold font-display mb-8 text-center flex items-center justify-center gap-2">
            <span className={clsx("w-4 h-4 rounded-full", typeColorHexClass)}></span> Evolution Chain <span className={clsx("w-4 h-4 rounded-full", typeColorHexClass)}></span>
          </h3>
          <EvolutionTree url={species.evolution_chain.url} currentName={pokemon.name} />
        </motion.div>
      )}

      {/* Combat Movepool Section */}
      <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.6 }}>
        <MovesTable pokemonId={pokemon.id} />
      </motion.div>
    </div>
  );
}
