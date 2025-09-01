// src/components/Button.tsx

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils'; // Assuming you have a cn utility for merging class names

// Define all the button style variants using CVA
const buttonVariants = cva(
    // Base classes applied to all variants
    'inline-flex items-center justify-center whitespace-nowrap font-bold font-sans transition-colors focus:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:cursor-not-allowed',
    {
        variants: {
            variant: {
                primary: 'bg-Button-bg-button-primary-default text-Text-text-on-dark hover:bg-Button-bg-button-primary-hover focus-visible:ring-Shadow-shadow-primary-focused disabled:bg-Button-bg-button-primary-disable disabled:text-Text-text-disabled-dark',
                secondary: 'bg-Button-bg-button-secondary-default text-Text-text-on-light border border-Stroke-stroke-btn-secondary hover:bg-Button-bg-button-secondary-hover focus-visible:ring-Shadow-shadow-secondary-focused disabled:bg-Button-bg-button-secondary-disable disabled:text-Text-text-disabled-dark',
                'secondary-brand': 'bg-Button-bg-button-secondary-brand-default text-Text-text-main border border-Stroke-stroke-btn-brand hover:bg-Button-bg-button-secondary-brand-hover focus-visible:ring-Shadow-shadow-brand-focused disabled:bg-Button-bg-button-secondary-brand-disable disabled:text-Text-text-disabled-dark',
                tertiary: 'bg-transparent text-Text-text-on-light hover:bg-Button-bg-button-tertiary-hover disabled:text-Text-text-disabled-dark',
                link: "text-Text-text-on-light hover:text-Text-text-main hover:underline underline-offset-4 disabled:text-Text-text-disabled-dark",
                error: 'bg-Button-bg-button-error-default text-Text-text-state hover:bg-Button-bg-button-error-hover focus-visible:ring-Shadow-shadow-error-focused disabled:bg-Button-bg-button-error-disable disabled:text-Text-text-disabled-light',
                success: 'bg-Button-bg-button-success-default text-Text-text-state hover:bg-Button-bg-button-success-hover focus-visible:ring-Shadow-shadow-success-focused disabled:bg-Button-bg-button-success-disable disabled:text-Text-text-disabled-light',
                warning: 'bg-Button-bg-button-warning-default text-Text-text-on-light hover:bg-Button-bg-button-warning-hover focus-visible:ring-Shadow-shadow-warning-focused disabled:bg-Button-bg-button-warning-disable disabled:text-Text-text-disabled-dark',
                wireframe: 'bg-Button-bg-button-wireframe-default hover:bg-Button-bg-button-wireframe-hover disabled:bg-Button-bg-button-wireframe-disable',
            },
            size: {
                sm: 'h-8 px-3 text-sm',
                md: 'h-10 px-4 text-base',
                lg: 'h-12 px-5 text-base',
            },
            shape: {
                default: 'rounded-md',
                rounded: 'rounded-full',
            },
            iconOnly: {
                true: '',
                false: '',
            }
        },
        // Compound variants for special cases, like icon-only padding
        compoundVariants: [
            {
                size: 'sm',
                iconOnly: true,
                className: 'p-2'
            },
            {
                size: 'md',
                iconOnly: true,
                className: 'p-2.5'
            },
            {
                size: 'lg',
                iconOnly: true,
                className: 'p-3'
            }
        ],
        defaultVariants: {
            variant: 'primary',
            size: 'md',
            shape: 'default',
        },
    }
);

// Define the component's props interface
export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    label?: string;
    leadingIcon?: React.ElementType;
    trailingIcon?: React.ElementType;
}

// Build the Button component
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, shape, label, leadingIcon: LeadingIcon, trailingIcon: TrailingIcon, ...props }, ref) => {

        const isIconOnly = (LeadingIcon || TrailingIcon) && !label;

        // Special handling for wireframe to render divs instead of text
        if (variant === 'wireframe') {
            const innerSizeClasses = { sm: 'h-3 w-[54px]', md: 'h-3.5 w-[75px]', lg: 'h-4 w-[91px]' };
            const iconSizeClasses = { sm: 'h-3 w-3', md: 'h-3.5 w-3.5', lg: 'h-4 w-4' };

            return (
                <div className={cn(buttonVariants({ variant, size, shape, className }), isIconOnly && size && 'p-0')}>
                    <div className={cn(
                        'rounded-sm bg-neutral-grey-200 group-hover:bg-neutral-grey-50',
                        isIconOnly ? (size ? iconSizeClasses[size] : '') : (size ? innerSizeClasses[size] : '')
                    )} />
                </div>
            );
        }

        return (
            <button
                className={cn(buttonVariants({ variant, size, shape, className, iconOnly: isIconOnly }))}
                ref={ref}
                {...props}
            >
                {LeadingIcon && <LeadingIcon className={cn("h-5 w-5", label && "mr-2")} />}
                {label}
                {TrailingIcon && <TrailingIcon className={cn("h-5 w-5", label && "ml-2")} />}
            </button>
        );
    }
);
Button.displayName = 'Button';