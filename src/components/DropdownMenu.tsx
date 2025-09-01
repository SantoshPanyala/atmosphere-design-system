// src/components/DropdownMenu.tsx
import React from 'react';
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';
import * as RadixScrollArea from '@radix-ui/react-scroll-area';
import { cva } from 'class-variance-authority';
import { cn } from '../utils';
import { IconCheck } from '@tabler/icons-react';

// --- STYLED SUB-COMPONENTS (All in one file) ---

const itemStyles = cva([
    'relative flex w-full cursor-pointer select-none items-center rounded-md px-3 py-2 text-base font-medium font-sans outline-none transition-colors',
    'text-Text-text-primary',
    'hover:bg-List-bg-list-item-hover hover:text-Main-solar-800',
    'focus:bg-List-bg-list-item-hover focus:text-Main-solar-800',
    'data-[disabled]:pointer-events-none data-[disabled]:text-Text-text-disabled data-[disabled]:opacity-70',
    '&[data-selected="true"]', 'bg-List-bg-list-item-hover text-Main-solar-800',
]);

const DropdownMenuItemContent = ({
                                     children,
                                     leadingIcon,
                                     helperText,
                                     trailingText,
                                 }: {
    children: React.ReactNode;
    leadingIcon?: React.ReactNode;
    helperText?: string;
    trailingText?: string;
}) => (
    <div className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            {leadingIcon && <div className="h-4 w-4 text-Icon-icon-secondary">{leadingIcon}</div>}
            <div className="flex items-baseline gap-2">
                <span>{children}</span>
                {helperText && <span className="font-sans text-sm font-medium text-Text-text-helper">{helperText}</span>}
            </div>
        </div>
        {trailingText && <span className="font-sans text-sm font-medium text-Text-text-helper">{trailingText}</span>}
    </div>
);

const DropdownMenuItem = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Item>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Item> & {
    leadingIcon?: React.ReactNode;
    helperText?: string;
    trailingText?: string;
    selected?: boolean;
}
>(({ className, children, leadingIcon, helperText, trailingText, selected, ...props }, ref) => (
    <RadixDropdownMenu.Item ref={ref} className={cn(itemStyles(), className)} data-selected={selected} {...props}>
        <DropdownMenuItemContent leadingIcon={leadingIcon} helperText={helperText} trailingText={trailingText}>
            {children}
        </DropdownMenuItemContent>
    </RadixDropdownMenu.Item>
));
DropdownMenuItem.displayName = 'DropdownMenuItem';

const DropdownMenuCheckboxItem = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.CheckboxItem>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.CheckboxItem>
>(({ className, children, ...props }, ref) => (
    <RadixDropdownMenu.CheckboxItem
        ref={ref}
        className={cn(itemStyles(), className)}
        {...props}
    >
        <div className="flex items-center gap-2">
            <div className="flex h-4 w-4 items-center justify-center rounded border border-Stroke-stroke-input-default bg-Stroke-stroke-checkbox-default data-[state=checked]:border-Main-solar-800 data-[state=checked]:bg-Main-solar-100">
                <RadixDropdownMenu.ItemIndicator>
                    <IconCheck className="h-3.5 w-3.5 text-black" />
                </RadixDropdownMenu.ItemIndicator>
            </div>
            <span>{children}</span>
        </div>
    </RadixDropdownMenu.CheckboxItem>
));
DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';


const DropdownMenuRadioItem = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.RadioItem>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.RadioItem>
>(({ className, children, ...props }, ref) => (
    <RadixDropdownMenu.RadioItem
        ref={ref}
        className={cn(itemStyles(), 'justify-between', className)}
        {...props}
    >
        {children}
        <RadixDropdownMenu.ItemIndicator>
            <IconCheck className="h-4 w-4 text-Text-text-main" />
        </RadixDropdownMenu.ItemIndicator>
    </RadixDropdownMenu.RadioItem>
));
DropdownMenuRadioItem.displayName = 'DropdownMenuRadioItem';


const DropdownMenuLabel = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Label>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Label>
>(({ className, ...props }, ref) => (
    <RadixDropdownMenu.Label ref={ref} className={cn('px-3 py-2 text-sm font-bold font-heading text-Text-text-primary', className)} {...props} />
));
DropdownMenuLabel.displayName = 'DropdownMenuLabel';

const DropdownMenuSeparator = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Separator>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Separator>
>(({ className, ...props }, ref) => (
    <RadixDropdownMenu.Separator ref={ref} className={cn('-mx-1 my-1 h-px bg-Stroke-stroke-divider-default', className)} {...props} />
));
DropdownMenuSeparator.displayName = 'DropdownMenuSeparator';

// --- MAIN COMPONENTS ---
const DropdownMenu = RadixDropdownMenu.Root;
const DropdownMenuTrigger = RadixDropdownMenu.Trigger;
const DropdownMenuRadioGroup = RadixDropdownMenu.RadioGroup;

const DropdownMenuContent = React.forwardRef<
    React.ElementRef<typeof RadixDropdownMenu.Content>,
    React.ComponentPropsWithoutRef<typeof RadixDropdownMenu.Content> & {
    disableScrolling?: boolean;
}
>(({ className, children, disableScrolling, ...props }, ref) => (
    <RadixDropdownMenu.Portal>
        <RadixDropdownMenu.Content
            ref={ref}
            sideOffset={5}
            className={cn('z-50 min-w-[288px] overflow-hidden rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200', className)}
            {...props}
        >
            {disableScrolling ? (
                <div>{children}</div>
            ) : (
                <RadixScrollArea.Root className="w-full h-full" type="auto">
                    <RadixScrollArea.Viewport className="max-h-72 w-full">
                        {children}
                    </RadixScrollArea.Viewport>
                    <RadixScrollArea.Scrollbar
                        className={cn('flex select-none touch-none p-0.5 transition-colors w-3 hover:bg-Neutral-grey-50/50')}
                        orientation="vertical"
                    >
                        <RadixScrollArea.Thumb className="relative flex-1 rounded-lg bg-scrollbar-thumb-default" />
                    </RadixScrollArea.Scrollbar>
                </RadixScrollArea.Root>
            )}
            <RadixDropdownMenu.Arrow className="fill-Neutral-grey-0" />
        </RadixDropdownMenu.Content>
    </RadixDropdownMenu.Portal>
));
DropdownMenuContent.displayName = 'DropdownMenuContent';


export {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
};