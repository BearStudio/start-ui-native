import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { cn } from '@/lib/tailwind/utils';

import { IconFolder } from '@/components/icons/generated';
import { Icon } from '@/components/icons/icon';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

type EmptyStateProps = {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  const { t } = useTranslation(['common']);

  return (
    <View
      className={cn(
        'flex-1 items-center justify-center gap-3 py-8 px-safe-offset-4',
        className
      )}
    >
      <Icon icon={IconFolder} className="size-10 text-muted-foreground" />
      <Text className="text-center text-lg font-semibold">
        {title ?? t('common:emptyState.title')}
      </Text>
      {description ? (
        <Text className="text-center" variant="muted">
          {description}
        </Text>
      ) : null}
      {onAction && actionLabel ? (
        <Button onPress={onAction} variant="outline">
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
