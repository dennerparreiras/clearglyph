import type { Meta, StoryObj } from '@storybook/react';

import { CgFindingMarker } from './CgFindingMarker';

const meta = {
  title: 'Design System/CgFindingMarker',
  component: CgFindingMarker,
} satisfies Meta<typeof CgFindingMarker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'ZWSP', title: 'U+200B' } };
