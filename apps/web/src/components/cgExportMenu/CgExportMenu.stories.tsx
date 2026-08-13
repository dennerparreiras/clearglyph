import type { Meta, StoryObj } from '@storybook/react';

import { CgExportMenu } from './CgExportMenu';

const meta = {
  title: 'Design System/CgExportMenu',
  component: CgExportMenu,
} satisfies Meta<typeof CgExportMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Export',
    items: [{ id: 'txt', label: 'Download .txt', onSelect: () => undefined }],
  },
};
