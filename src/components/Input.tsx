import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

// CVA for the shared container styles
const inputContainerVariants = cva(
    'flex w-full rounded-md border shadow-sm transition-colors',
    {
        variants: {
            variant: {
                default:
                    'bg-Input-bg-input-default border-Stroke-stroke-input-default focus-within:border-Stroke-stroke-input-focused focus-within:ring-2 focus-within:ring-Shadow-shadow-primary-focused',
                destructive:
                    'bg-Input-bg-input-default border-Stroke-stroke-input-error focus-within:border-Stroke-stroke-input-error focus-within:ring-2 focus-within:ring-Shadow-shadow-error-focused',
                success:
                    'bg-Input-bg-input-default border-Succes-green-100 focus-within:border-Succes-green-100 focus-within:ring-2 focus-within:ring-Shadow-shadow-success-focused',
                warning:
                    'bg-Input-bg-input-default border-Warning-orange-100 focus-within:border-Warning-orange-100 focus-within:ring-2 focus-within:ring-Shadow-shadow-warning-focused',
            },
            disabled: {
                true: 'bg-Input-bg-input-disabled border-Stroke-stroke-input-disabled cursor-not-allowed',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

// Define props that can handle both input and textarea attributes
export type InputProps = {
    as?: 'input' | 'textarea';
    label?: string;
    helperText?: string;
    inputSize?: 'sm' | 'md' | 'lg';
    leadingIcon?: React.ElementType;
    trailingIcon?: React.ElementType;
    isWireframe?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> &
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> &
    VariantProps<typeof inputContainerVariants>;


const Input = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
    (
        {
            as = 'input',
            className,
            variant,
            inputSize = 'md',
            disabled,
            label,
            helperText,
            leadingIcon: LeadingIcon,
            trailingIcon: TrailingIcon,
            isWireframe,
            ...props
        },
        ref
    ) => {
        const Component = as;

        const getTextColor = () => {
            switch (variant) {
                case 'destructive': return 'text-Text-text-error';
                case 'success': return 'text-Text-text-success';
                case 'warning': return 'text-Text-text-warning';
                default: return 'text-Text-text-secondary-dark';
            }
        };

        const sizeStyles = {
            sm: 'h-8 text-sm',
            md: 'h-10 text-base',
            lg: 'h-12 text-base',
        };

        // --- WIREFRAME RENDER ---
        if (isWireframe) {
            const heightClass = as === 'textarea' ? 'h-24' : sizeStyles[inputSize];
            return (
                <div className="w-full animate-pulse">
                    <div className="h-4 w-1/4 bg-Neutral-grey-200 rounded-sm mb-1" />
                    <div className={cn(
                        "flex items-center p-2 w-full rounded-md bg-Input-bg-input-default border border-Stroke-stroke-input-default",
                        heightClass
                    )}>
                        <div className="w-full h-full bg-Neutral-grey-200 rounded-sm" />
                    </div>
                    <div className="h-3 w-1/2 bg-Neutral-grey-200 rounded-sm mt-1" />
                </div>
            )
        }

        // --- DEFAULT RENDER ---
        return (
            <div className={cn('w-full', disabled && 'opacity-50')}>
                {label && (
                    <label
                        htmlFor={props.id}
                        className={cn(
                            'block text-sm font-bold font-heading mb-1',
                            disabled ? 'text-Text-text-disabled-dark' : getTextColor()
                        )}
                    >
                        {label}
                    </label>
                )}
                <div
                    className={cn(
                        inputContainerVariants({ variant, disabled }),
                        as === 'input' && sizeStyles[inputSize],
                        'items-center'
                    )}
                >
                    {LeadingIcon && as === 'input' && (
                        <LeadingIcon className="h-5 w-5 ml-3 text-Text-text-secondary-dark flex-shrink-0" />
                    )}
                    <Component
                        ref={ref as any}
                        disabled={disabled}
                        className={cn(
                            'flex-grow h-full bg-transparent px-3 py-2 text-sm placeholder:text-neutral-400 focus:outline-none disabled:cursor-not-allowed',
                            'text-Text-text-on-light',
                            as === 'textarea' && 'min-h-[80px]',
                            className
                        )}
                        {...props}
                    />
                    {TrailingIcon && as === 'input' && (
                        <TrailingIcon className={cn('h-5 w-5 mr-3 flex-shrink-0', getTextColor())} />
                    )}
                </div>
                {helperText && (
                    <p
                        className={cn(
                            'mt-1 text-xs font-sans',
                            disabled ? 'text-Text-text-disabled-dark' : getTextColor()
                        )}
                    >
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export { Input };