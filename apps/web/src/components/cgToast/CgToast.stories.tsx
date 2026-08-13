import type { Meta, StoryObj } from '@storybook/react';

import { CgToast } from './CgToast';

const meta = {
  title: 'Design System/CgToast',
  component: CgToast,
} satisfies Meta<typeof CgToast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { message: 'Copied' } };
