import Constants, { ExecutionEnvironment } from 'expo-constants';

import { env } from '@/env';

function isExpoGo() {
  return Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
}

function shouldReportToObserve() {
  if (isExpoGo()) {
    return false;
  }

  if (env.EXPO_PUBLIC_OBSERVE_ENABLED === 'false') {
    return false;
  }

  if (env.EXPO_PUBLIC_OBSERVE_ENABLED === 'true') {
    return true;
  }

  return env.NODE_ENV === 'production';
}

/**
 * Report a caught error. In production native builds this forwards to Expo
 * Observe (`Observe.reportError`) when `expo-observe` is available. Expo Go
 * does not include that native module, so the require is deferred and skipped
 * there. Development logs to the console unless Observe is explicitly enabled.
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
    // Missing native module (Expo Go, or a JS-only export without a rebuild).
  }
}
