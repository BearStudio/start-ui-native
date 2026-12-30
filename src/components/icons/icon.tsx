import type { StyleProp, ViewStyle } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { cn } from '@/lib/tailwind/utils';

export type IconComponentType = React.ComponentType<
  {
    style?: StyleProp<ExplicitAny>;
    width?: number;
    height?: number;
  } & Record<string, unknown>
>;

type IconProps = {
  icon: IconComponentType;
  className?: string;
};

export const Icon = ({ icon: IconComponent, className }: IconProps) => {
  const resolved = useResolveClassNames(
    cn('text-foreground size-4', className)
  ) as ViewStyle;

  const { width, height, ...style } = resolved;

  return (
    <IconComponent
      style={style}
      {...(typeof width === 'number' && { width })}
      {...(typeof height === 'number' && { height })}
    />
  );
};
