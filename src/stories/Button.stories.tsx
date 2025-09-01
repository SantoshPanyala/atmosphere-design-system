// src/stories/Button.stories.tsx

import type { Meta, StoryObj } from '@storybook/react';
import { Button, type ButtonProps } from '../components/Button';
import { IconStar, IconArrowRight, IconSettings } from '@tabler/icons-react';

// @ts-ignore
const meta: Meta<ButtonProps & { showLeadingIcon: boolean; showTrailingIcon: boolean }> = {
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    argTypes: {
        // ... the rest of your argTypes object remains unchanged
        variant: {
            control: { type: 'select' },
            options: ['primary', 'secondary', 'secondary-brand', 'tertiary', 'link', 'error', 'success', 'warning', 'wireframe'],
        },
        size: {
            control: { type: 'radio' },
            options: ['sm', 'md', 'lg'],
        },
        shape: {
            control: { type: 'radio' },
            options: ['default', 'rounded'],
        },
        label: { control: 'text' },
        disabled: { control: 'boolean' },
        showLeadingIcon: {
            control: 'boolean',
            name: 'Show Leading Icon',
            description: 'Toggles visibility of the leading icon for demo purposes.',
        },
        showTrailingIcon: {
            control: 'boolean',
            name: 'Show Trailing Icon',
            description: 'Toggles visibility of the trailing icon for demo purposes.',
        }
    },
};

export default meta;
// We define a new type for the story's args that includes our Storybook-only controls
type StoryArgs = ButtonProps & { showLeadingIcon?: boolean, showTrailingIcon?: boolean };
type Story = StoryObj<StoryArgs>;


// The main interactive story
export const Playground: Story = {
    args: {
        variant: 'primary',
        size: 'md',
        shape: 'default',
        label: 'Button',
        disabled: false,
        showLeadingIcon: true,
        showTrailingIcon: true,
    },
    // THE FIX: We destructure the args to separate the button's real props
    // from our story-specific controls before rendering.
    render: ({ showLeadingIcon, showTrailingIcon, ...buttonProps }) => {
        return (
            <Button
                {...buttonProps}
                leadingIcon={showLeadingIcon ? IconStar : undefined}
                trailingIcon={showTrailingIcon ? IconArrowRight : undefined}
            />
        );
    },
};

// Story to showcase icon-only buttons
export const IconOnly: Story = {
    args: {
        variant: 'secondary',
        size: 'md',
        shape: 'default',
        label: '',
        showLeadingIcon: true,
    },
    // THE FIX: Applying the same destructuring pattern here.
    render: ({ showLeadingIcon, ...buttonProps }) => {
        return (
            <Button
                {...buttonProps}
                leadingIcon={showLeadingIcon ? IconSettings : undefined}
            />
        );
    },
};

// Story to showcase the wireframe variant (no changes needed here)
export const Wireframe: Story = {
    args: {
        variant: 'wireframe',
        size: 'md',
        shape: 'default',
    },
};