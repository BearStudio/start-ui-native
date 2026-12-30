import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { IconBookOpenFill } from '@/components/icons/generated';
import { EmptyState } from '@/components/ui/empty-state';

const meta: Meta<typeof EmptyState> = {
  title: 'UI/EmptyState',
  component: EmptyState,
  parameters: {
    notes: 'Reusable empty placeholder for query-driven lists and details.',
  },
  args: {
    icon: IconBookOpenFill,
    title: 'Nothing here yet',
    description: "There's nothing to show right now.",
  },
  decorators: [
    (Story) => (
      <View className="flex flex-1 bg-white">
        <Story />
      </View>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};
