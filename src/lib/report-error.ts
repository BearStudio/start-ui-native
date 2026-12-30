import Constants, { ExecutionEnvironment } from 'expo-constants';

import { env } from '@/env';

function loadObserve() {
  if (
    env.EXPO_PUBLIC_OBSERVE_ENABLED !== 'true' ||
    // The native module is not included in Expo Go.
    Constants.executionEnvironment === ExecutionEnvironment.StoreClient
  ) {
    return undefined;
  }

  try {
    // oxlint-disable-next-line typescript/no-require-imports
    return (require('expo-observe') as typeof import('expo-observe')).Observe;
  } catch {
    // Missing native module (JS running on a binary built without it).
    return undefined;
  }
}

// Loaded at startup, not on the first report: importing Observe also installs
// its handler for unhandled JS errors.
const observe = loadObserve();

/**
 * Report a caught error. Logs to the console in development, and forwards to
 * Expo Observe when `EXPO_PUBLIC_OBSERVE_ENABLED` is `true`. Observe only sends
 * data from release builds.
 *
 * See https://docs.expo.dev/versions/v58.0.0/sdk/observe/ and
 * https://docs.expo.dev/eas/observe/errors/
 */
export function reportError(error: unknown) {
  if (env.NODE_ENV === 'development') {
    console.error(error);
  }

  observe?.reportError(error);
}
