import type { Meta, StoryObj } from '@storybook/react';

import { CgInspectorToolbar } from './CgInspectorToolbar';

const meta = {
  title: 'Design System/CgInspectorToolbar',
  component: CgInspectorToolbar,
} satisfies Meta<typeof CgInspectorToolbar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Commands',
    actions: [{ id: 'safe', label: 'Clean safely', onClick: () => undefined }],
  },
};
