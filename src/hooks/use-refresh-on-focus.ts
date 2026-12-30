import { hashKey, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';

/**
 * Refetch the given query, if stale, when the screen is focused again.
 * Skips the first focus (mount) because `useFocusEffect` also runs then.
 */
export function useRefreshOnFocus(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  const isFirstFocus = useRef(true);
  // Stable across renders, unlike the key itself: `useFocusEffect` runs again
  // whenever its callback changes.
  const queryHash = hashKey(queryKey);

  useFocusEffect(
    useCallback(() => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }

      void queryClient.refetchQueries({
        predicate: (query) => query.queryHash === queryHash,
        stale: true,
        type: 'active',
      });
    }, [queryClient, queryHash])
  );
}
