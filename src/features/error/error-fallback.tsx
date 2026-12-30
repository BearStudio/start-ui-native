import { type ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { reportError } from '@/lib/report-error';

import { ErrorState } from '@/components/ui/error-state';

import { env } from '@/env';
import { ViewSafeContent } from '@/layout/view-safe-content';

export function RootErrorFallback({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation(['layout']);

  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <ViewSafeContent>
      <View className="flex-1">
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
      </View>
    </ViewSafeContent>
  );
}
