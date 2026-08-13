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

export const Marked: Story = {
  args: {
    value: 'Hello\u200Bworld',
    onChange: () => undefined,
    findingCount: 1,
    selectedId: null,
    fallback: false,
    describedBy: 'help-marked',
    markers: [
      {
        id: 'zwsp-1',
        utf16Start: 5,
        utf16End: 6,
        label: 'U+200B',
        title: 'U+200B ZERO WIDTH SPACE',
      },
    ],
  },
};
