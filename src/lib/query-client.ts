import {
  focusManager,
  onlineManager,
  QueryClient,
} from '@tanstack/react-query';
import * as Network from 'expo-network';
import { AppState, Platform } from 'react-native';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Avoid refetching (every loaded page, for infinite queries) each time
      // a screen or the app is focused again.
      staleTime: 30_000,
    },
  },
});

function setupFocusManager() {
  AppState.addEventListener('change', (status) => {
    focusManager.setFocused(status === 'active');
  });
}

function setupOnlineManager() {
  onlineManager.setEventListener((setOnline) => {
    let initialized = false;

    // `isConnected` is optional: only an explicit `false` means offline,
    // otherwise queries would stay paused on an unknown network state.
    const syncOnline = (state: Network.NetworkState) => {
      setOnline(state.isConnected !== false);
    };

    const subscription = Network.addNetworkStateListener((state) => {
      initialized = true;
      syncOnline(state);
    });

    Network.getNetworkStateAsync()
      .then((state) => {
        if (!initialized) {
          syncOnline(state);
        }
      })
      .catch(() => {
        // getNetworkStateAsync can reject on some platforms / SDK versions.
      });

    return () => subscription.remove();
  });
}

// React Query already handles focus and network status in the browser.
if (Platform.OS !== 'web') {
  setupFocusManager();
  setupOnlineManager();
}
