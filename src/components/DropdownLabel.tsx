// src/components/DropdownLabel.tsx
import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

const dropdownLabelVariants = cva(
    'w-full pt-0.5',
    {
        variants: {
            withDivider: {
                true: 'border-b border-Stroke-stroke-divider-default pb-0.5',
            },
        },
    }
);

export interface DropdownLabelProps
    extends React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Label>,
        VariantProps<typeof dropdownLabelVariants> {}

const DropdownLabel = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Label>,
    DropdownLabelProps
>(({ className, withDivider, children, ...props }, ref) => (
    <RadixDropdownMenu.Label ref={ref} asChild>
        <div className={cn(dropdownLabelVariants({ withDivider }), className)} {...props}>
            <div className="flex h-10 items-center self-stretch px-3">
                <div className="font-sans text-base font-bold text-Text-text-primary">
                    {children}
                </div>
            </div>
        </div>
    </RadixDropdownMenu.Label>
));
DropdownLabel.displayName = 'DropdownLabel';

export { DropdownLabel };