import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { ErrorState } from '@/components/ui/error-state';

const meta: Meta<typeof ErrorState> = {
  title: 'UI/ErrorState',
  component: ErrorState,
  parameters: {
    notes: 'Reusable error placeholder with a retry action for query views.',
  },
  args: {
    title: 'Something went wrong',
    description: 'Check your connection and try again.',
    onRetry: () => undefined,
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

type Story = StoryObj<typeof ErrorState>;

export const Default: Story = {};
