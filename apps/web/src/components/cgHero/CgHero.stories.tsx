import type { Meta, StoryObj } from '@storybook/react';

import { CgHero } from './CgHero';

const meta = {
  title: 'Design System/CgHero',
  component: CgHero,
} satisfies Meta<typeof CgHero>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
