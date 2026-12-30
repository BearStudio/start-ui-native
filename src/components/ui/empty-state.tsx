import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { cn } from '@/lib/tailwind/utils';

import { IconFolder } from '@/components/icons/generated';
import { Icon, type IconComponentType } from '@/components/icons/icon';
import { Text } from '@/components/ui/text';

type EmptyStateProps = {
  title?: string;
  description?: string;
  icon?: IconComponentType;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon = IconFolder,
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
      <Icon icon={icon} className="text-muted-foreground size-10" />
      <Text className="text-center text-lg font-semibold">
        {title ?? t('common:emptyState.title')}
      </Text>
      <Text className="text-center" variant="muted">
        {description ?? t('common:emptyState.description')}
      </Text>
    </View>
  );
}
