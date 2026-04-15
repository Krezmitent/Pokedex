"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface SpriteContextType {
  is3D: boolean;
  toggle3D: () => void;
  isAnimated3D: boolean;
  toggleAnimated3D: () => void;
}

const SpriteContext = createContext<SpriteContextType | undefined>(undefined);

export const SpriteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [is3D, setIs3D] = useState(false);
  const [isAnimated3D, setIsAnimated3D] = useState(true);

  // Optionally persist this to localStorage
  useEffect(() => {
    const saved3D = localStorage.getItem("pokedex-3d-preference");
    if (saved3D !== null) {
      setIs3D(saved3D === "true");
    }
    const savedAnimated = localStorage.getItem("pokedex-animated-preference");
    if (savedAnimated !== null) {
      setIsAnimated3D(savedAnimated === "true");
    }
  }, []);

  const toggle3D = () => {
    setIs3D((prev) => {
      const next = !prev;
      localStorage.setItem("pokedex-3d-preference", String(next));
      return next;
    });
  };

  const toggleAnimated3D = () => {
    setIsAnimated3D((prev) => {
      const next = !prev;
      localStorage.setItem("pokedex-animated-preference", String(next));
      return next;
    });
  };

  return (
    <SpriteContext.Provider value={{ is3D, toggle3D, isAnimated3D, toggleAnimated3D }}>
      {children}
    </SpriteContext.Provider>
  );
};

export const useSprite = () => {
  const context = useContext(SpriteContext);
  if (!context) {
    throw new Error("useSprite must be used within a SpriteProvider");
  }
  return context;
};
