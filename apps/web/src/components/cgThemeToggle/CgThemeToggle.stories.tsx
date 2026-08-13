import type { Meta, StoryObj } from '@storybook/react';

import { CgThemeToggle } from './CgThemeToggle';

const meta = {
  title: 'Design System/CgThemeToggle',
  component: CgThemeToggle,
} satisfies Meta<typeof CgThemeToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { theme: 'light', onChange: () => undefined } };
