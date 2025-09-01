import React from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import { IconChevronDown, IconCheck } from '@tabler/icons-react';
import { cn } from '../utils';

const Select = RadixSelect.Root;
const SelectGroup = RadixSelect.Group;
const SelectValue = RadixSelect.Value;
const SelectArrow = RadixSelect.Arrow;

const SelectTrigger = React.forwardRef<
    React.ElementRef<typeof RadixSelect.Trigger>,
    React.ComponentPropsWithoutRef<typeof RadixSelect.Trigger> & {
    icon?: React.ElementType
}
>(({ className, children, icon: Icon, ...props }, ref) => (
    <RadixSelect.Trigger
        ref={ref}
        className={cn(
            'flex h-10 w-full items-center justify-between rounded-md border border-Stroke-stroke-input-default bg-Input-bg-input-default px-3 py-2 text-sm text-Text-text-primary placeholder:text-Text-text-helper',
            'hover:border-Stroke-stroke-input-hover',
            'focus:outline-none focus:ring-2 focus:ring-Shadow-shadow-primary-focused focus:border-Stroke-stroke-input-focused',
            'data-[state=open]:border-Stroke-stroke-input-focused data-[state=open]:ring-2 data-[state=open]:ring-Shadow-shadow-primary-focused',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
        )}
        {...props}
    >
        <div className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-Icon-icon-secondary" />}
            {children}
        </div>
        <RadixSelect.Icon asChild>
            <IconChevronDown className="h-4 w-4 opacity-50" />
        </RadixSelect.Icon>
    </RadixSelect.Trigger>
));
SelectTrigger.displayName = RadixSelect.Trigger.displayName;

const SelectContent = React.forwardRef<
    React.ElementRef<typeof RadixSelect.Content>,
    React.ComponentPropsWithoutRef<typeof RadixSelect.Content>
>(({ className, children, position = 'popper', ...props }, ref) => (
    <RadixSelect.Portal>
        <RadixSelect.Content
            ref={ref}
            className={cn(
                'relative z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-Stroke-stroke-input-default bg-Neutral-grey-0 text-Text-text-primary shadow-Shadows/shadow200',
                className
            )}
            position={position}
            {...props}
        >
            <RadixSelect.Viewport className="p-1">
                {children}
            </RadixSelect.Viewport>
            <SelectArrow className="fill-Neutral-grey-0" />
        </RadixSelect.Content>
    </RadixSelect.Portal>
));
SelectContent.displayName = RadixSelect.Content.displayName;

const SelectItem = React.forwardRef<
    React.ElementRef<typeof RadixSelect.Item>,
    React.ComponentPropsWithoutRef<typeof RadixSelect.Item>
>(({ className, children, ...props }, ref) => (
    <RadixSelect.Item
        ref={ref}
        className={cn(
            'relative flex w-full cursor-pointer select-none items-center rounded-md py-1.5 pl-3 pr-8 text-sm font-medium outline-none',
            'hover:bg-List-bg-list-item-hover focus:bg-List-bg-list-item-hover',
            'data-[state=checked]:text-Text-text-main data-[state=checked]:font-bold',
            'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
            className
        )}
        {...props}
    >
        <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
        <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
            <RadixSelect.ItemIndicator>
                <IconCheck className="h-4 w-4" />
            </RadixSelect.ItemIndicator>
        </span>
    </RadixSelect.Item>
));
SelectItem.displayName = RadixSelect.Item.displayName;

export { Select, SelectGroup, SelectValue, SelectTrigger, SelectContent, SelectItem, SelectArrow };