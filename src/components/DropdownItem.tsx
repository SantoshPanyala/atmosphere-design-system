// src/components/DropdownItem.tsx
import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { cva } from 'class-variance-authority';
import { cn } from '../utils';

const dropdownItemVariants = cva(
    [
        'relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-base font-medium font-sans outline-none transition-colors',
        'text-Text-text-primary',
        'hover:bg-List-bg-list-item-hover hover:text-Main-solar-800',
        'focus:bg-List-bg-list-item-hover focus:text-Main-solar-800',
        'data-[disabled]:pointer-events-none data-[disabled]:text-Text-text-disabled data-[disabled]:opacity-70',
    ]
);

export interface DropdownItemProps extends React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Item> {}

const DropdownItem = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Item>,
    DropdownItemProps
>(({ className, children, ...props }, ref) => (
    <RadixDropdownMenu.Item
        ref={ref}
        className={cn(dropdownItemVariants(), className)}
        {...props}
    >
        {children}
    </RadixDropdownMenu.Item>
));
DropdownItem.displayName = 'DropdownItem';

export { DropdownItem };