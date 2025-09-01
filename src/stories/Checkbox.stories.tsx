import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import { Checkbox } from '../components/Checkbox';

const meta: Meta<typeof Checkbox> = {
    title: 'Components/Checkbox',
    component: Checkbox,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: { type: 'radio' },
            options: ['square', 'circle'],
        },
        checked: {
            control: { type: 'radio' },
            options: [true, false, 'indeterminate'],
            description: 'Sets the initial checked state of the component.',
        },
        disabled: {
            control: 'boolean',
        },
        isWireframe: {
            control: 'boolean',
        },
        label: {
            control: 'text',
        },
        helperText: {
            control: 'text',
        },
    },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

// Base template for interactive stories
const InteractiveCheckboxTemplate: Story = {
    render: (args) => {
        // Use state to make the component interactive in the Storybook canvas
        // @ts-ignore
        const [isChecked, setIsChecked] = useState<boolean | 'indeterminate'>(args.checked);

        // Update the state if the control in the Storybook panel is changed
        useEffect(() => {
            // @ts-ignore
            return setIsChecked(args.checked);
        }, [args.checked]);

        return (
            <Checkbox
                {...args}
                checked={isChecked}
                onCheckedChange={setIsChecked}
            />
        );
    },
};

export const Default: Story = {
    ...InteractiveCheckboxTemplate,
    args: {
        id: 'default',
        label: 'I agree to the terms and conditions',
        helperText: 'You must agree to proceed.',
        variant: 'square',
        checked: false,
        disabled: false,
        isWireframe: false,
    },
};

export const Circle: Story = {
    ...InteractiveCheckboxTemplate,
    args: {
        ...Default.args,
        id: 'circle',
        variant: 'circle',
    },
};

export const Indeterminate: Story = {
    ...InteractiveCheckboxTemplate,
    args: {
        ...Default.args,
        id: 'indeterminate',
        label: 'Select all permissions',
        checked: 'indeterminate',
    },
};

export const Wireframe: Story = {
    // This story doesn't need to be interactive, so it doesn't use the template
    args: {
        ...Default.args,
        id: 'wireframe',
        isWireframe: true,
    },
};