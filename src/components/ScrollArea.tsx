// src/components/ScrollArea.tsx
import React from 'react';
import * as RadixScrollArea from '@radix-ui/react-scroll-area';
import { cn } from '../utils';

const ScrollArea = React.forwardRef<
    React.ElementRef<typeof RadixScrollArea.Root>,
    React.ComponentPropsWithoutRef<typeof RadixScrollArea.Root>
>(({ className, children, ...props }, ref) => (
    <RadixScrollArea.Root
        ref={ref}
        className={cn('relative overflow-hidden', className)}
        {...props}
    >
        <RadixScrollArea.Viewport className="h-full w-full rounded-[inherit]">
            {children}
        </RadixScrollArea.Viewport>
        <ScrollBar />
        <RadixScrollArea.Corner />
    </RadixScrollArea.Root>
));
ScrollArea.displayName = RadixScrollArea.Root.displayName;

const ScrollBar = React.forwardRef<
    React.ElementRef<typeof RadixScrollArea.Scrollbar>,
    React.ComponentPropsWithoutRef<typeof RadixScrollArea.Scrollbar>
>(({ className, orientation = 'vertical', ...props }, ref) => (
    <RadixScrollArea.Scrollbar
        ref={ref}
        orientation={orientation}
        className={cn(
            'flex select-none touch-none p-0.5 transition-colors',
            orientation === 'vertical' && 'w-3',
            orientation === 'horizontal' && 'h-3 flex-col',
            'hover:bg-Neutral-grey-50/50',
            className
        )}
        {...props}
    >
        <RadixScrollArea.Thumb
            // REWRITTEN: Using the new, simpler class name for the thumb
            className="relative flex-1 rounded-lg bg-scrollbar-thumb-default"
        />
    </RadixScrollArea.Scrollbar>
));
ScrollBar.displayName = RadixScrollArea.Scrollbar.displayName;

export { ScrollArea, ScrollBar };