import type { Meta, StoryObj } from '@storybook/react';

import { CgHeader } from './CgHeader';

const meta = {
  title: 'Design System/CgHeader',
  component: CgHeader,
} satisfies Meta<typeof CgHeader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { tools: <span>Tools</span> } };
