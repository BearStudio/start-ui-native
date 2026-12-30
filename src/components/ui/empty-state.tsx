import { View } from 'react-native';

import { Icon, type IconComponentType } from '@/components/icons/icon';
import { Text } from '@/components/ui/text';

type EmptyStateProps = {
  icon: IconComponentType;
  title: string;
  description: string;
};

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 py-8 px-safe-offset-4">
      <Icon icon={icon} className="text-muted-foreground size-10" />
      <Text className="text-center text-lg font-semibold">{title}</Text>
      <Text className="text-center" variant="muted">
        {description}
      </Text>
    </View>
  );
}
