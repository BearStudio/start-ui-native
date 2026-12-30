import { useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';

/**
 * Refetch stale active queries when a screen is focused again.
 * Skips the first focus (mount) because `useFocusEffect` also runs then.
 */
export function useRefreshOnFocus() {
  const queryClient = useQueryClient();
  const isFirstFocus = useRef(true);

  useFocusEffect(
    useCallback(() => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }

      void queryClient.refetchQueries({ stale: true, type: 'active' });
    }, [queryClient])
  );
}
