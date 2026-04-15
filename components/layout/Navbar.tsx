"use client";

import Link from "next/link";
import { Search, Cuboid, Image as ImageIcon } from "lucide-react";
import { useSprite } from "@/lib/contexts/SpriteContext";
import clsx from "clsx";

export default function Navbar() {
  const { is3D, toggle3D, isAnimated3D, toggleAnimated3D } = useSprite();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 rounded-b-2xl mx-auto max-w-7xl mt-2 px-6 shadow-sm">
      <div className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 rounded-full bg-pokedex-red flex items-center justify-center overflow-hidden border-2 border-white/80 shadow-[0_0_10px_rgba(220,10,45,0.5)] group-hover:scale-110 transition-transform duration-300">
            <div className="absolute top-1/2 w-full h-[2px] bg-white/80 -translate-y-1/2"></div>
            <div className="absolute w-3 h-3 bg-white/80 rounded-full border-2 border-pokedex-red"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400">
            Poké<span className="text-pokedex-red">dex</span>
          </span>
        </Link>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* 3D Global Toggle */}
          <button 
            onClick={toggle3D} 
            className="flex items-center gap-1 text-sm font-bold text-neutral-600 dark:text-neutral-300 hover:text-pokedex-red transition-all glass-card px-3 py-2 rounded-full"
            title="Toggle 3D Sprites"
          >
            {is3D ? <Cuboid className="w-4 h-4 text-pokedex-red" /> : <ImageIcon className="w-4 h-4" />}
            <span className="hidden sm:inline">{is3D ? "3D" : "2D Arts"}</span>
          </button>

          {/* Animated vs Static 3D Sub-Toggle */}
          {is3D && (
            <button 
              onClick={toggleAnimated3D} 
              className="flex items-center gap-1 text-sm font-bold text-neutral-600 dark:text-neutral-300 hover:text-pokedex-red transition-all glass-card px-3 py-2 rounded-full border-l border-white/20 ml-1"
              title="Toggle HD Static / Retro Animated"
            >
              <span className="hidden sm:inline">{isAnimated3D ? "Animated" : "HD Static"}</span>
            </button>
          )}

          {/* Global Search Button */}
          <Link href="/search" className="flex items-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-pokedex-red dark:hover:text-pokedex-red transition-colors glass-card px-4 py-2 rounded-full">
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Advanced Search</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
