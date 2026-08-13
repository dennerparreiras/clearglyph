import type { Meta, StoryObj } from '@storybook/react';

import { CgIconButton } from './CgIconButton';

const meta = {
  title: 'Design System/CgIconButton',
  component: CgIconButton,
} satisfies Meta<typeof CgIconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Undo' } };
