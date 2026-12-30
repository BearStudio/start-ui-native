import { type ErrorBoundaryProps } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { reportError } from '@/lib/report-error';

import { ErrorState } from '@/components/ui/error-state';

import { env } from '@/env';
import { useThemeSync } from '@/features/theme/use-theme-sync';
import { ViewSafeContent } from '@/layout/view-safe-content';

export function RootErrorFallback({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation(['layout']);
  // Root layout is unmounted when this boundary is shown: restore the Uniwind
  // theme from storage and paint the full-screen background here.
  useThemeSync();

  useEffect(() => {
    reportError(error);
  }, [error]);

  return (
    <ViewSafeContent className="bg-background">
      <ErrorState
        description={
          env.NODE_ENV === 'development'
            ? error.message
            : t('layout:errorBoundary.description')
        }
        onRetry={retry}
      />
    </ViewSafeContent>
  );
}
