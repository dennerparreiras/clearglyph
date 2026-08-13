import type { Meta, StoryObj } from '@storybook/react';

import { CgFindingList } from './CgFindingList';

const meta = {
  title: 'Design System/CgFindingList',
  component: CgFindingList,
} satisfies Meta<typeof CgFindingList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Findings',
    selectedId: 'a',
    onSelect: () => undefined,
    items: [{ id: 'a', label: 'U+200B', meta: '1:1' }],
  },
};
