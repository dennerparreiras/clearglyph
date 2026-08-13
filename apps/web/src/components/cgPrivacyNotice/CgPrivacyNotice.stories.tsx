import type { Meta, StoryObj } from '@storybook/react';

import { CgPrivacyNotice } from './CgPrivacyNotice';

const meta = {
  title: 'Design System/CgPrivacyNotice',
  component: CgPrivacyNotice,
} satisfies Meta<typeof CgPrivacyNotice>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
