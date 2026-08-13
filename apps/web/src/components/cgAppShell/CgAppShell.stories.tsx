import type { Meta, StoryObj } from '@storybook/react';

import { CgAppShell } from './CgAppShell';

const meta = {
  title: 'Design System/CgAppShell',
  component: CgAppShell,
} satisfies Meta<typeof CgAppShell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { header: <header>Header</header>, footer: <footer>Footer</footer>, children: <p>Main</p> },
};
