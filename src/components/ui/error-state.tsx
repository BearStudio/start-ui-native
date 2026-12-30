import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { cn } from '@/lib/tailwind/utils';

import { IconAlertTriangle, IconRefreshCw } from '@/components/icons/generated';
import { Icon } from '@/components/icons/icon';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel,
  className,
}: ErrorStateProps) {
  const { t } = useTranslation(['common']);

  return (
    <View
      className={cn(
        'flex-1 items-center justify-center gap-3 py-8 px-safe-offset-4',
        className
      )}
    >
      <Icon icon={IconAlertTriangle} className="size-10 text-destructive" />
      <Text className="text-center text-lg font-semibold">
        {title ?? t('common:errorState.title')}
      </Text>
      <Text className="text-center" variant="muted">
        {description ?? t('common:errorState.description')}
      </Text>
      {onRetry ? (
        <Button onPress={onRetry} variant="outline">
          <Icon icon={IconRefreshCw} />
          <Button.Text>
            {retryLabel ?? t('common:errorState.retry')}
          </Button.Text>
        </Button>
      ) : null}
    </View>
  );
}
