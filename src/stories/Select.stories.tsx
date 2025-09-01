// src/stories/Select.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../components/Select';
import { IconCategory2 } from '@tabler/icons-react';
import React from 'react';

const meta: Meta<typeof Select> = {
    title: 'Components/Select',
    component: Select,
    tags: ['autodocs'],
};

export default meta;

// Defines the type for the story's args, including our custom controls
type SelectStoryArgs = React.ComponentProps<typeof Select> & {
    withIcon?: boolean;
    withLabel?: boolean;
};

type Story = StoryObj<SelectStoryArgs>;

const SelectItems = () => (
    <SelectGroup>
        <SelectItem value="travel">Travel</SelectItem>
        <SelectItem value="entertainment">Entertainment</SelectItem>
        <SelectItem value="education">Education</SelectItem>
        <SelectItem value="government">Government</SelectItem>
        <SelectItem value="nonprofit">Nonprofit</SelectItem>
        <SelectItem value="economic" disabled>Economic (Disabled)</SelectItem>
    </SelectGroup>
);

const SelectWithLabel = ({ id, label, children }: { id: string, label: string, children: React.ReactNode }) => (
    <div className="w-[288px]">
        <label htmlFor={id} className="block text-sm font-bold font-heading text-Text-text-secondary-dark mb-1">
            {label}
        </label>
        {children}
    </div>
);

export const Playground: Story = {
    name: 'Interactive Playground',
    argTypes: {
        disabled: { control: 'boolean' },
        withIcon: { control: 'boolean', name: 'Show Icon' },
        withLabel: { control: 'boolean', name: 'Show Label' },
    },
    args: {
        disabled: false,
        withIcon: true,
        withLabel: true,
    },
    render: (args) => {
        const selectComponent = (
            <Select disabled={args.disabled}>
                <SelectTrigger icon={args.withIcon ? IconCategory2 : undefined}>
                    <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItems />
                </SelectContent>
            </Select>
        );

        return args.withLabel ? (
            <SelectWithLabel id="playground" label="Category">
                {selectComponent}
            </SelectWithLabel>
        ) : (
            <div className="w-[288px]">{selectComponent}</div>
        );
    },
};