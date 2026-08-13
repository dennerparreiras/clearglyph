import type { Meta, StoryObj } from '@storybook/react';

import { CgVisuallyHidden } from './CgVisuallyHidden';

const meta = {
  title: 'Design System/CgVisuallyHidden',
  component: CgVisuallyHidden,
} satisfies Meta<typeof CgVisuallyHidden>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Hidden' } };
