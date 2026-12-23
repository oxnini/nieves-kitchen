'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { myRatingsKey } from './queryKeys';

export interface MyRating {
  stars: number;
  name: string | null;
  comment: string | null;
  comment_status: 'pending' | 'approved' | 'hidden';
}

const COLUMNS = 'stars, name, comment, comment_status';
const keyFor = (slug: string) => [...myRatingsKey, slug] as const;

/** This cook's own rating of one recipe. `enabled` once they have cooked it
    and have a session; until then nothing loads. */
export function useMyRating(slug: string, enabled: boolean) {
  return useQuery<MyRating | null>({
    queryKey: keyFor(slug),
    queryFn: async () => {
      const { createClient } = await import('@/lib/supabase/client');
      const { data, error } = await createClient()
        .from('recipe_ratings')
        .select(COLUMNS)
        .eq('recipe_slug', slug)
        .maybeSingle();
      if (error) throw error;
      return data as MyRating | null;
    },
    enabled,
    refetchOnWindowFocus: false,
  });
}

export function useSaveRating(slug: string) {
  const queryClient = useQueryClient();
  return useMutation<MyRating, Error, { stars: number; name: string | null; comment: string | null }>({
    mutationFn: async (rating) => {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('No session');
      const { data, error } = await supabase
        .from('recipe_ratings')
        .upsert({ user_id: session.user.id, recipe_slug: slug, ...rating }, { onConflict: 'user_id,recipe_slug' })
        .select(COLUMNS)
        .single();
      if (error) throw error;
      return data as MyRating;
    },
    onSuccess: (saved) => queryClient.setQueryData(keyFor(slug), saved),
  });
}
