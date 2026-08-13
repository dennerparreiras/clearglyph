import type { Meta, StoryObj } from '@storybook/react';

import { CgDiffPreviewDialog } from './CgDiffPreviewDialog';

const meta = {
  title: 'Design System/CgDiffPreviewDialog',
  component: CgDiffPreviewDialog,
} satisfies Meta<typeof CgDiffPreviewDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    open: true,
    title: 'Review',
    body: 'Confirm',
    confirmLabel: 'Confirm',
    cancelLabel: 'Cancel',
    onConfirm: () => undefined,
    onCancel: () => undefined,
    changes: [{ id: '1', label: 'Remove ZWSP' }],
  },
};
