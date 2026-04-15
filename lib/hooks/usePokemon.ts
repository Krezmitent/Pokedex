import { useQuery } from '@tanstack/react-query';
import { getPokemonDetail, getPokemonSpecies } from '../api/pokeApi';

export const usePokemon = (nameOrId: string | number) => {
  return useQuery({
    queryKey: ['pokemon', nameOrId],
    queryFn: () => getPokemonDetail(nameOrId),
    staleTime: 1000 * 60 * 60, // 1 hour (Pokemon data rarely changes)
  });
};

export const usePokemonSpecies = (nameOrId: string | number) => {
  return useQuery({
    queryKey: ['pokemon-species', nameOrId],
    queryFn: () => getPokemonSpecies(nameOrId),
    staleTime: 1000 * 60 * 60,
  });
};
