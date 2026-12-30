import { useTranslation } from 'react-i18next';
import { View, type StyleProp } from 'react-native';

import { cn } from '@/lib/tailwind/utils';

import { IconFolder } from '@/components/icons/generated';
import { Icon } from '@/components/icons/icon';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

type EmptyStateIcon = React.ComponentType<
  {
    style?: StyleProp<ExplicitAny>;
    width?: number;
    height?: number;
  } & Record<string, unknown>
>;

type EmptyStateProps = {
  title?: string;
  description?: string;
  icon?: EmptyStateIcon;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon = IconFolder,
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
      <Icon icon={icon} className="size-10 text-muted-foreground" />
      <Text className="text-center text-lg font-semibold">
        {title ?? t('common:emptyState.title')}
      </Text>
      <Text className="text-center" variant="muted">
        {description ?? t('common:emptyState.description')}
      </Text>
      {onAction && actionLabel ? (
        <Button onPress={onAction} variant="outline">
          {actionLabel}
        </Button>
      ) : null}
    </View>
  );
}
