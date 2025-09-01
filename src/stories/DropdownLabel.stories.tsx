// src/stories/DropdownLabel.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { DropdownLabel } from '../components/DropdownLabel';

// Imports needed for our strategy
import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../utils';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { Button } from '../components/Button';
import { DropdownItem } from '../components/DropdownItem';

// --- Static Version for Docs ---
// A non-Radix component that perfectly mimics the style of our DropdownLabel
// for stable documentation rendering.
const staticLabelVariants = cva(
    'w-full pt-0.5',
    {
        variants: {
            withDivider: {
                true: 'border-b border-Stroke-stroke-input-default pb-0.5',
            },
        },
    }
);

const StaticDropdownLabel = ({
                                 children,
                                 withDivider,
                                 className,
                             }: {
    children: React.ReactNode;
    withDivider?: boolean;
    className?: string;
}) => (
    <div className={cn(staticLabelVariants({ withDivider }), className)}>
        <div className="flex h-10 items-center self-stretch px-3">
            <div className="font-sans text-base font-bold text-Text-text-primary">
                {children}
            </div>
        </div>
    </div>
);
// --- End Static Version ---


const meta: Meta<typeof DropdownLabel> = {
    title: 'Atoms/DropdownLabel',
    // The Docs page will still read props from the REAL component
    component: DropdownLabel,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

// ================================================================================================
// STORIES FOR THE "DOCS" PAGE
// These stories use the simple StaticDropdownLabel to ensure the Docs page renders correctly.
// ================================================================================================

export const WithoutDivider: Story = {
    name: "Docs | State: Without Divider",
    render: () => <StaticDropdownLabel>Menu Header</StaticDropdownLabel>,
};

export const WithDivider: Story = {
    name: "Docs | State: With Divider",
    render: () => <StaticDropdownLabel withDivider>Menu Header</StaticDropdownLabel>,
};


// ================================================================================================
// STORY FOR THE "CANVAS" TAB
// This story uses the REAL DropdownLabel component inside a fully functional dropdown menu.
// Use the "Canvas" tab in Storybook to interact with it.
// ================================================================================================

export const InteractiveDemo: Story = {
    name: "Canvas | Interactive Demo",
    render: () => (
        <div className="p-8">
            <RadixDropdownMenu.Root>
                <RadixDropdownMenu.Trigger asChild>
                    <Button label="Open Interactive Menu" />
                </RadixDropdownMenu.Trigger>
                <RadixDropdownMenu.Content className="w-72 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200">
                    <DropdownLabel withDivider>Menu Header</DropdownLabel>
                    <DropdownItem>Profile</DropdownItem>
                    <DropdownItem>Billing</DropdownItem>
                    <DropdownItem disabled>Settings (Disabled)</DropdownItem>
                </RadixDropdownMenu.Content>
            </RadixDropdownMenu.Root>
        </div>
    ),
};