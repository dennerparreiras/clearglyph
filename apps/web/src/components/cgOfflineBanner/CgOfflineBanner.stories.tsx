import type { Meta, StoryObj } from '@storybook/react';

import { CgOfflineBanner } from './CgOfflineBanner';

const meta = {
  title: 'Design System/CgOfflineBanner',
  component: CgOfflineBanner,
} satisfies Meta<typeof CgOfflineBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { offline: true } };
