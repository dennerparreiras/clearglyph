import type { Meta, StoryObj } from '@storybook/react';

import { CgTextInspector } from './CgTextInspector';

const meta = {
  title: 'Design System/CgTextInspector',
  component: CgTextInspector,
} satisfies Meta<typeof CgTextInspector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 'Hello',
    onChange: () => undefined,
    findingCount: 0,
    selectedId: null,
    fallback: true,
    describedBy: 'help',
  },
};
