import { useQuery } from '@tanstack/react-query';
import { getPokemonMovesData } from '../api/pokeApi';

export const usePokemonMoves = (id: number) => {
  return useQuery({
    queryKey: ['pokemon-moves', id],
    queryFn: () => getPokemonMovesData(id),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};
