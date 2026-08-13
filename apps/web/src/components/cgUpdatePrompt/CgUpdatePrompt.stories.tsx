import type { Meta, StoryObj } from '@storybook/react';

import { CgUpdatePrompt } from './CgUpdatePrompt';

const meta = {
  title: 'Design System/CgUpdatePrompt',
  component: CgUpdatePrompt,
} satisfies Meta<typeof CgUpdatePrompt>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { available: true, onReload: () => undefined, onDismiss: () => undefined },
};
