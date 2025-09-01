import React from 'react';
import * as RadixCheckbox from '@radix-ui/react-checkbox';
import { IconCheck, IconMinus } from '@tabler/icons-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

const checkboxVariants = cva(
    'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed',
    {
        variants: {
            variant: {
                square: 'rounded',
                circle: 'rounded-full',
            },
            checked: {
                true: 'border-transparent bg-Main-solar-100 text-white',
                false: 'border-Stroke-stroke-input-default bg-white',
                indeterminate: 'border-transparent bg-Main-solar-100 text-white',
            },
            disabled: {
                true: 'border-Stroke-stroke-input-disabled bg-Neutral-grey-50',
                false: '',
            },
        },
        defaultVariants: {
            variant: 'square',
            checked: false,
            disabled: false,
        },
    }
);

// @ts-ignore
export interface CheckboxProps extends React.ComponentPropsWithoutRef<typeof RadixCheckbox.Root>, VariantProps<typeof checkboxVariants> {
    id: string;
    label: string;
    helperText?: string;
    isWireframe?: boolean;
}

export const Checkbox = React.forwardRef<React.ElementRef<typeof RadixCheckbox.Root>, CheckboxProps>(
    ({ id, label, variant, helperText, checked, disabled, isWireframe, className, ...props }, ref) => {
        if (isWireframe) {
            return (
                <div className="flex items-start gap-3">
                    <div className={cn('w-5 h-5 bg-neutral-200', variant === 'square' ? 'rounded' : 'rounded-full')} />
                    <div className="flex flex-col gap-1.5">
                        <div className="w-40 h-4 bg-neutral-200 rounded-sm" />
                        <div className="w-48 h-3 bg-neutral-200 rounded-sm" />
                    </div>
                </div>
            );
        }

        return (
            <div className="flex items-start gap-3">
                <RadixCheckbox.Root
                    ref={ref}
                    id={id}
                    checked={checked}
                    disabled={disabled}
                    className={cn(checkboxVariants({ variant, checked: checked === 'indeterminate' ? 'indeterminate' : !!checked, disabled }), className)}
                    {...props}
                >
                    <RadixCheckbox.Indicator>
                        {checked === 'indeterminate' ? (
                            <IconMinus size={16} />
                        ) : variant === 'circle' && checked ? (
                            <div className="w-2.5 h-2.5 bg-white rounded-full" />
                        ) : (
                            <IconCheck size={16} />
                        )}
                    </RadixCheckbox.Indicator>
                </RadixCheckbox.Root>
                <div className="grid gap-1.5 leading-none">
                    <label
                        htmlFor={id}
                        className={cn('text-sm font-medium leading-none', disabled ? 'cursor-not-allowed text-neutral-400' : '')}
                    >
                        {label}
                    </label>
                    {helperText && <p className="text-sm text-neutral-500">{helperText}</p>}
                </div>
            </div>
        );
    }
);

Checkbox.displayName = 'Checkbox';