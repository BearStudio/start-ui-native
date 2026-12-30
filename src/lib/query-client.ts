import {
  focusManager,
  onlineManager,
  QueryClient,
} from '@tanstack/react-query';
import * as Network from 'expo-network';
import { AppState, Platform, type AppStateStatus } from 'react-native';

export const queryClient = new QueryClient();

function onAppStateChange(status: AppStateStatus) {
  // React Query already refetches on window focus in the browser.
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}

function setupFocusManager() {
  if (Platform.OS === 'web') {
    return;
  }

  AppState.addEventListener('change', onAppStateChange);
}

function setupOnlineManager() {
  if (Platform.OS === 'web') {
    return;
  }

  onlineManager.setEventListener((setOnline) => {
    let initialized = false;

    const subscription = Network.addNetworkStateListener((state) => {
      initialized = true;
      setOnline(!!state.isConnected);
    });

    Network.getNetworkStateAsync()
      .then((state) => {
        if (!initialized) {
          setOnline(!!state.isConnected);
        }
      })
      .catch(() => {
        // getNetworkStateAsync can reject on some platforms / SDK versions.
      });

    return () => subscription.remove();
  });
}

setupFocusManager();
setupOnlineManager();
