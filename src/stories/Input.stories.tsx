import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../components/Input';
import { IconMail, IconAlertCircle, IconCircleCheck, IconExclamationCircle } from '@tabler/icons-react';

// @ts-ignore
const meta: Meta<typeof Input> = {
    title: 'Components/Input',
    component: Input,
    tags: ['autodocs'],
    argTypes: {
        as: {
            control: { type: 'radio' },
            options: ['input', 'textarea'],
        },
        variant: {
            control: { type: 'radio' },
            options: ['default', 'destructive', 'success', 'warning'],
        },
        inputSize: {
            control: { type: 'select' },
            options: ['sm', 'md', 'lg'],
            if: { arg: 'as', eq: 'input' },
        },
        label: { control: 'text' },
        helperText: { control: 'text' },
        disabled: { control: 'boolean' },
        isWireframe: { control: 'boolean' },
        showLeadingIcon: {
            control: 'boolean',
            name: 'Show Leading Icon',
            if: { arg: 'as', eq: 'input' },
        },
        showTrailingIcon: {
            control: 'boolean',
            name: 'Show Trailing Icon',
            if: { arg: 'as', eq: 'input' },
        },
        leadingIcon: { control: { type: null } },
        trailingIcon: { control: { type: null } },
    },
};

export default meta;
type Story = StoryObj<typeof Input & { showLeadingIcon?: boolean; showTrailingIcon?: boolean }>;

const getTrailingIcon = (variant?: 'default' | 'destructive' | 'success' | 'warning') => {
    switch (variant) {
        case 'destructive': return IconAlertCircle;
        case 'success': return IconCircleCheck;
        case 'warning': return IconExclamationCircle;
        default: return undefined;
    }
}

export const Playground: Story = {
    args: {
        as: 'input',
        variant: 'default',
        inputSize: 'md',
        label: 'Contact',
        placeholder: 'you@example.com',
        helperText: "We'll never share your email.",
        disabled: false,
        isWireframe: false,
        showLeadingIcon: true,
        showTrailingIcon: true,
    },
    render: ({ showLeadingIcon, showTrailingIcon, ...args }) => {
        return (
            <Input
                {...args}
                leadingIcon={args.as === 'input' && showLeadingIcon ? IconMail : undefined}
                trailingIcon={args.as === 'input' && showTrailingIcon ? getTrailingIcon(args.variant) : undefined}
                rows={args.as === 'textarea' ? 5 : undefined}
            />
        );
    },
};

export const Wireframe: Story = {
    args: {
        isWireframe: true,
    },
    render: (args) => (
        <div className="space-y-8">
            <Input {...args} as="input" />
            <Input {...args} as="textarea" />
        </div>
    )
};