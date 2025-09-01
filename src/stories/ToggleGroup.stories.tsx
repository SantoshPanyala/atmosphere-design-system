// src/stories/ToggleGroup.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ToggleGroup, ToggleGroupItem } from '../components/ToggleGroup';
import { IconAlignCenter, IconAlignLeft, IconAlignRight, IconPencil, IconCalendar, IconAdjustments } from '@tabler/icons-react';

const meta: Meta<typeof ToggleGroup> = {
    title: 'Components/ToggleGroup',
    component: ToggleGroup,
    tags: ['autodocs'],
    argTypes: {
        type: {
            control: 'radio',
            options: ['single', 'multiple'],
            defaultValue: 'single',
        },
        variant: {
            control: 'select',
            options: ['secondary', 'secondary-brand', 'primary'],
            defaultValue: 'secondary',
        },
        shape: {
            control: 'radio',
            options: ['default', 'rounded'],
            defaultValue: 'default',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            defaultValue: 'md',
        },
    },
};

export default meta;
type Story = StoryObj<typeof ToggleGroup>;

export const Default: Story = {
    name: 'Default Toggle Group',
    args: {
        type: 'single',
        variant: 'secondary',
        shape: 'default',
        defaultValue: 'center', // Radix uses defaultValue for uncontrolled components
    },
    render: (args) => (
        <ToggleGroup {...args}>
            <ToggleGroupItem value="left" aria-label="Align left">
                <IconAlignLeft size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
                <IconAlignCenter size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
                <IconAlignRight size={16} />
            </ToggleGroupItem>
        </ToggleGroup>
    ),
};

export const RoundedPill: Story = {
    name: 'Rounded (Pill) Shape',
    args: {
        type: 'single',
        variant: 'secondary-brand',
        shape: 'rounded',
        defaultValue: 'edit',
    },
    render: (args) => (
        <ToggleGroup {...args}>
            <ToggleGroupItem value="edit" aria-label="Edit">
                <IconPencil size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem value="adjust" aria-label="Adjust">
                <IconAdjustments size={16} />
            </ToggleGroupItem>
            <ToggleGroupItem value="calendar" aria-label="Calendar">
                <IconCalendar size={16} />
            </ToggleGroupItem>
        </ToggleGroup>
    ),
};

export const WithLabels: Story = {
    name: 'With Text Labels',
    args: {
        type: 'single',
        variant: 'secondary',
        shape: 'default',
        defaultValue: 'months',
    },
    render: (args) => (
        <ToggleGroup {...args}>
            <ToggleGroupItem value="days">Days</ToggleGroupItem>
            <ToggleGroupItem value="months">Months</ToggleGroupItem>
            <ToggleGroupItem value="years">Years</ToggleGroupItem>
        </ToggleGroup>
    ),
};