import { hashKey, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

/**
 * Refetch the given query, if stale, when the screen is focused again.
 */
export function useRefreshOnFocus(queryKey: QueryKey) {
  const queryClient = useQueryClient();
  // Stable across renders, unlike the key itself: `useFocusEffect` runs again
  // whenever its callback changes.
  const queryHash = hashKey(queryKey);

  useFocusEffect(
    useCallback(() => {
      void queryClient.refetchQueries(
        {
          predicate: (query) => query.queryHash === queryHash,
          stale: true,
          type: 'active',
        },
        // Reuse the request already started by the mount on the first focus.
        { cancelRefetch: false }
      );
    }, [queryClient, queryHash])
  );
}
