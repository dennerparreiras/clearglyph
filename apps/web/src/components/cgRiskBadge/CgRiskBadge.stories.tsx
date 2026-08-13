import type { Meta, StoryObj } from '@storybook/react';

import { CgRiskBadge } from './CgRiskBadge';

const meta = {
  title: 'Design System/CgRiskBadge',
  component: CgRiskBadge,
} satisfies Meta<typeof CgRiskBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { severity: 'high', label: 'High' } };
