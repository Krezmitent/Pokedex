import { useQuery } from '@tanstack/react-query';
import { getAllPokemonSearchData, GqlPokemonSearchData } from '../api/pokeApi';

export const useDexSearchPool = () => {
  return useQuery<GqlPokemonSearchData[]>({
    queryKey: ['search-pool-all'],
    queryFn: getAllPokemonSearchData,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};
