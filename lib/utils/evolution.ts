import { EvolutionChain } from "@/lib/types/pokemon";

// Helper function to flatten the recursive tree into a 1D array of arrays, representing steps
// Example: Bulbasaur -> Ivysaur -> Venusaur = [[Bulba], [Ivy], [Venu]]
// Eevee -> Vaporeon, Jolteon, Flareon = [[Eevee], [Vaporeon, Jolteon, Flareon]]

export function flattenEvolutionChain(chain: EvolutionChain): EvolutionChain[][] {
  const stages: EvolutionChain[][] = [];

  let currentStage: EvolutionChain[] = [chain];

  while (currentStage.length > 0) {
    stages.push(currentStage);

    let nextStage: EvolutionChain[] = [];
    currentStage.forEach((node) => {
      if (node.evolves_to && node.evolves_to.length > 0) {
        nextStage = [...nextStage, ...node.evolves_to];
      }
    });

    currentStage = nextStage;
  }

  return stages;
}
