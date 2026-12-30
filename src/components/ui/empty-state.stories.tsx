import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { EmptyState } from '@/components/ui/empty-state';

const meta: Meta<typeof EmptyState> = {
  title: 'UI/EmptyState',
  component: EmptyState,
  parameters: {
    notes: 'Reusable empty placeholder for query-driven lists and details.',
  },
  args: {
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

export const WithAction: Story = {
  name: 'With action',
  args: {
    actionLabel: 'Refresh',
    onAction: () => undefined,
  },
};
