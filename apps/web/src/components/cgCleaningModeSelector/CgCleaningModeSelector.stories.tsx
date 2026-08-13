import type { Meta, StoryObj } from '@storybook/react';

import { CgCleaningModeSelector } from './CgCleaningModeSelector';

const meta = {
  title: 'Design System/CgCleaningModeSelector',
  component: CgCleaningModeSelector,
} satisfies Meta<typeof CgCleaningModeSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 'safe',
    onChange: () => undefined,
    legend: 'Mode',
    safeLabel: 'Safe',
    strictLabel: 'Strict',
  },
};
