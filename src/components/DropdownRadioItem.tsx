// src/components/DropdownRadioItem.tsx
import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '../utils';
import { IconCheck } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';

// REWRITTEN: Base styles no longer include horizontal padding (px-3)
const itemStyles = cva(
    [
        'relative flex cursor-pointer select-none items-center rounded-md py-2 text-base font-medium font-sans outline-none transition-colors',
        'text-Text-text-primary',
        'hover:bg-List-bg-list-item-hover hover:text-Main-solar-800',
        'focus:bg-List-bg-list-item-hover focus:text-Main-solar-800',
        'data-[disabled]:pointer-events-none data-[disabled]:text-Text-text-disabled data-[disabled]:opacity-70',
    ]
);

export interface DropdownRadioItemProps
    extends React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.RadioItem> {}

const DropdownRadioItem = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.RadioItem>,
    DropdownRadioItemProps
>(({ className, children, ...props }, ref) => (
    <RadixDropdownMenu.RadioItem
        ref={ref}
        // REWRITTEN: Padding is now explicit: pl-8 for the icon, pr-3 for the right side.
        className={cn(itemStyles(), 'pl-8 pr-3', className)}
        {...props}
    >
        <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
            <RadixDropdownMenu.ItemIndicator>
                <IconCheck className="h-4 w-4 text-Text-text-main" />
            </RadixDropdownMenu.ItemIndicator>
        </span>
        {children}
    </RadixDropdownMenu.RadioItem>
));
DropdownRadioItem.displayName = RadixDropdownMenu.RadioItem.displayName;

export { DropdownRadioItem };