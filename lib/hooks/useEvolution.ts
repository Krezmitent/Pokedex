import { useQuery } from '@tanstack/react-query';
import { getEvolutionChain } from '../api/pokeApi';

export const useEvolutionChain = (url: string | undefined) => {
  return useQuery({
    queryKey: ['evolution-chain', url],
    queryFn: () => getEvolutionChain(url as string),
    enabled: !!url, // Only fetch when URL is available
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
};
