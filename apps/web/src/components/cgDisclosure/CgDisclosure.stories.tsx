import type { Meta, StoryObj } from '@storybook/react';

import { CgDisclosure } from './CgDisclosure';

const meta = {
  title: 'Design System/CgDisclosure',
  component: CgDisclosure,
} satisfies Meta<typeof CgDisclosure>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { title: 'More', children: <p>Details</p> } };
