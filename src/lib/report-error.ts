import Constants, { ExecutionEnvironment } from 'expo-constants';

import { env } from '@/env';

function shouldReportToObserve() {
  return (
    env.EXPO_PUBLIC_OBSERVE_ENABLED === 'true' &&
    Constants.executionEnvironment !== ExecutionEnvironment.StoreClient
  );
}

/**
 * Report a caught error. Logs to the console in development, and forwards to
 * Expo Observe when `EXPO_PUBLIC_OBSERVE_ENABLED` is `true`. Observe only sends
 * data from release builds, and its native module is not included in Expo Go.
 *
 * See https://docs.expo.dev/versions/v58.0.0/sdk/observe/ and
 * https://docs.expo.dev/eas/observe/errors/
 */
export function reportError(error: unknown) {
  if (env.NODE_ENV === 'development') {
    console.error(error);
  }

  if (!shouldReportToObserve()) {
    return;
  }

  try {
    // Deferred so Expo Go never evaluates the native module on import.
    // oxlint-disable-next-line typescript/no-require-imports
    const { Observe } =
      require('expo-observe') as typeof import('expo-observe');
    Observe.reportError(error);
  } catch {
    // Missing native module (JS running on a binary built without it).
  }
}
