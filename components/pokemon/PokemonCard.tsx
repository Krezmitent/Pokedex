"use client";

import { usePokemon, usePokemonSpecies } from "@/lib/hooks/usePokemon";
import { formatPokemonId, capitalize } from "@/lib/utils/format";
import { getPokemonGradient, POKEMON_TYPE_COLORS } from "@/lib/utils/colors";
import { useSprite } from "@/lib/contexts/SpriteContext";
import { motion } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";
import { Sparkles } from "lucide-react";

interface PokemonCardProps {
  name: string;
}

export default function PokemonCard({ name }: PokemonCardProps) {
  const { data: pokemon, isLoading, isError } = usePokemon(name);
  const { data: species } = usePokemonSpecies(name);
  const { is3D, isAnimated3D } = useSprite();

  // Fallback Skeleton loading state
  if (isLoading) {
    return (
      <div className="h-64 rounded-2xl glass-panel animate-pulse flex flex-col items-center justify-center p-4">
        <div className="w-1/2 h-4 bg-white/20 rounded-full mb-4"></div>
        <div className="w-32 h-32 bg-white/10 rounded-full mb-4"></div>
        <div className="flex gap-2">
          <div className="w-16 h-6 bg-white/20 rounded-full"></div>
        </div>
      </div>
    );
  }

  if (isError || !pokemon) {
    return (
      <div className="h-64 rounded-2xl glass-panel flex items-center justify-center text-neutral-400">
        Failed to load
      </div>
    );
  }

  const primaryType = pokemon.types[0].type.name;
  const gradient = getPokemonGradient(primaryType);

  const fallbackSprite = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png";
  
  let spriteUrl = pokemon.sprites.other["official-artwork"].front_default || fallbackSprite;
  
  if (is3D) {
    if (isAnimated3D && pokemon.sprites.other?.showdown?.front_default) {
      spriteUrl = pokemon.sprites.other.showdown.front_default;
    } else if (!isAnimated3D && pokemon.sprites.other?.home?.front_default) {
      spriteUrl = pokemon.sprites.other.home.front_default;
    }
  }

  return (
    <Link href={`/pokemon/${pokemon.id}`} className="block block-outline-none group">
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        whileTap={{ scale: 0.95 }}
        className={clsx(
          "relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer border border-white/20",
          "bg-gradient-to-br",
          gradient
        )}
      >
        {/* ID Number inside card top-right */}
        <div className="absolute top-4 right-4 z-10 font-display font-bold text-lg text-black/20 dark:text-white/30">
          {formatPokemonId(pokemon.id)}
        </div>

        {/* PokeBall Watermark */}
        <div className="absolute -right-8 -bottom-8 opacity-20 transform -rotate-12 w-40 h-40">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-white">
            <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 90C27.9 90 10 72.1 10 50S27.9 10 50 10s40 17.9 40 40-17.9 40-40 40zM50 35c-8.3 0-15 6.7-15 15s6.7 15 15 15 15-6.7 15-15-6.7-15-15-15zm0 20c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5z" />
          </svg>
        </div>

        {/* Info Area */}
        <div className="absolute inset-0 p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-2 drop-shadow-md">
            <h2 className="font-display font-bold text-2xl text-white tracking-wide">
              {capitalize(pokemon.name)}
            </h2>
            {species?.is_legendary && (
              <span className="text-yellow-300" title="Legendary Pokémon"><Sparkles className="w-5 h-5 fill-current" /></span>
            )}
            {species?.is_mythical && (
              <span className="text-pink-300" title="Mythical Pokémon"><Sparkles className="w-5 h-5 fill-current" /></span>
            )}
          </div>
          
          <div className="flex flex-col gap-2 relative z-10">
            {pokemon.types.map((t) => {
              const typeColor = POKEMON_TYPE_COLORS[t.type.name];
              return (
                <div
                  key={t.type.name}
                  className={clsx(
                    "px-3 py-1 rounded-full text-xs font-semibold w-max shadow-sm backdrop-blur-md bg-white/30 text-white",
                    typeColor?.shadow || ""
                  )}
                >
                  {capitalize(t.type.name)}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Artwork */}
        <motion.div 
          className="absolute right-2 bottom-2 w-32 h-32 md:w-36 md:h-36 object-contain z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={spriteUrl}
            alt={pokemon.name}
            className="w-full h-full object-contain filter drop-shadow-xl"
            loading="lazy"
          />
        </motion.div>
      </motion.div>
    </Link>
  );
}
