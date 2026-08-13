import type { Meta, StoryObj } from '@storybook/react';

import { CgFindingsSummary } from './CgFindingsSummary';

const meta = {
  title: 'Design System/CgFindingsSummary',
  component: CgFindingsSummary,
} satisfies Meta<typeof CgFindingsSummary>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Summary',
    emptyLabel: 'None',
    items: [{ id: 'hidden', label: 'Hidden', count: 1 }],
  },
};
