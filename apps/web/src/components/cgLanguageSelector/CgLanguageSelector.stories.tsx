import type { Meta, StoryObj } from '@storybook/react';

import { CgLanguageSelector } from './CgLanguageSelector';

const meta = {
  title: 'Design System/CgLanguageSelector',
  component: CgLanguageSelector,
} satisfies Meta<typeof CgLanguageSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { value: 'en', onChange: () => undefined } };
