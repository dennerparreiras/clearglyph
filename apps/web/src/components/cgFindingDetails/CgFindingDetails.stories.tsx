import type { Meta, StoryObj } from '@storybook/react';

import { CgFindingDetails } from './CgFindingDetails';

const meta = {
  title: 'Design System/CgFindingDetails',
  component: CgFindingDetails,
} satisfies Meta<typeof CgFindingDetails>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: 'Finding', emptyLabel: 'None', rows: [{ label: 'Code point', value: 'U+200B' }] },
};
