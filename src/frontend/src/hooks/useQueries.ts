import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetThemeColor() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['themeColor'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getThemeColor();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useSetDefaultThemeColor() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (themeColor: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.setDefaultThemeColor(themeColor);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['themeColor'] });
    },
  });
}

