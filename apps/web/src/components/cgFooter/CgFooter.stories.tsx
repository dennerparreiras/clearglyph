import type { Meta, StoryObj } from '@storybook/react';

import { CgFooter } from './CgFooter';

const meta = {
  title: 'Design System/CgFooter',
  component: CgFooter,
} satisfies Meta<typeof CgFooter>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
