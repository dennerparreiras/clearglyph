import type { Meta, StoryObj } from '@storybook/react';

import { CgButton } from './CgButton';

const meta = {
  title: 'Design System/CgButton',
  component: CgButton,
} satisfies Meta<typeof CgButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: 'Clean safely', variant: 'primary' },
};

export const Busy: Story = {
  args: { children: 'Generating file', variant: 'primary', busy: true },
};
