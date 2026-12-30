import { type ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { reportError } from '@/lib/report-error';

import { ErrorState } from '@/components/ui/error-state';

import { env } from '@/env';
import { useThemeSync } from '@/features/theme/use-theme-sync';
import { useThemedStyle } from '@/features/theme/use-themed-style';
import { ViewSafeContent } from '@/layout/view-safe-content';

export function RootErrorFallback({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation(['layout']);
  // Root layout is unmounted when this boundary is shown; restore Uniwind
  // theme from storage and paint a full-screen background ourselves.
  useThemeSync();
  const themedStyle = useThemedStyle();

  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <View
      className="flex-1 bg-background"
      style={{ flex: 1, backgroundColor: themedStyle.backgroundColor }}
    >
      <ViewSafeContent className="flex-1 bg-background">
        <ErrorState
          title={t('layout:errorBoundary.title')}
          description={
            env.NODE_ENV === 'development'
              ? error.message
              : t('layout:errorBoundary.description')
          }
          retryLabel={t('layout:errorBoundary.retry')}
          onRetry={retry}
        />
      </ViewSafeContent>
    </View>
  );
}
