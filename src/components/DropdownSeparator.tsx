// src/components/DropdownSeparator.tsx
import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import { cn } from '../utils';

export interface DropdownSeparatorProps
    extends React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator> {}

const DropdownSeparator = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Separator>,
    DropdownSeparatorProps
    // FIX: Removed the extra space in the arrow function syntax (was `= >`, now `=>`)
>(({ className, ...props }, ref) => (
    <RadixDropdownMenu.Separator
        ref={ref}
        // Style for the divider line, using the correct token
        className={cn('-mx-1 my-1 h-px bg-Stroke-stroke-divider-default', className)}
        {...props}
    />
));
DropdownSeparator.displayName = 'DropdownSeparator';

export { DropdownSeparator };