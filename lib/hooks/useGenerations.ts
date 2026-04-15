import { useQuery } from '@tanstack/react-query';
import { getGenerations } from '../api/pokeApi';

export const useGenerations = () => {
  return useQuery({
    queryKey: ['generations'],
    queryFn: getGenerations,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours (List of generations never changes)
  });
};
