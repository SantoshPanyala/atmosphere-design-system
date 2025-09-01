// src/components/ToggleGroup.tsx
import React from 'react';
import * as RadixToggleGroup from '@radix-ui/react-toggle-group';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

// This context allows the parent ToggleGroup to pass its variant and shape to the children
const ToggleGroupContext = React.createContext<{
    variant: VariantProps<typeof toggleGroupItemVariants>['variant'];
    shape?: VariantProps<typeof toggleGroupItemVariants>['shape'];
}>({
    variant: 'secondary',
    shape: 'default',
});

// CVA variants for the individual toggle items, mimicking your Button styles
const toggleGroupItemVariants = cva(
    'inline-flex items-center justify-center whitespace-nowrap font-bold font-sans transition-colors focus:outline-none focus:z-10 disabled:opacity-50 disabled:cursor-not-allowed [&:not(:first-child)]:-ml-px',
    {
        variants: {
            variant: {
                primary: 'bg-Button-bg-button-primary-default text-Text-text-on-dark hover:bg-Button-bg-button-primary-hover focus-visible:ring-Shadow-shadow-primary-focused',
                secondary: 'bg-Button-bg-button-secondary-default text-Text-text-on-light border border-Stroke-stroke-btn-secondary data-[state=on]:bg-Button-bg-button-primary-default data-[state=on]:text-Text-text-on-dark hover:bg-Button-bg-button-secondary-hover data-[state=on]:border-transparent',
                'secondary-brand': 'bg-Button-bg-button-secondary-brand-default text-Text-text-main border border-Stroke-stroke-btn-brand data-[state=on]:bg-Button-bg-button-primary-default data-[state=on]:text-Text-text-on-dark hover:bg-Button-bg-button-secondary-brand-hover data-[state=on]:border-transparent',
                // Add other variants as needed, mapping the "on" state to an active style
            },
            shape: {
                default: 'first:rounded-l-md last:rounded-r-md',
                rounded: 'first:rounded-l-full last:rounded-r-full',
            },
            size: {
                sm: 'h-8 px-3 text-sm',
                md: 'h-10 px-4 text-base',
                lg: 'h-12 px-5 text-base',
            },
        },
        defaultVariants: {
            variant: 'secondary',
            shape: 'default',
            size: 'md',
        },
    }
);

// The main ToggleGroup component that wraps the Radix Root
const ToggleGroup = React.forwardRef<
    React.ElementRef<typeof RadixToggleGroup.Root>,
    React.ComponentPropsWithoutRef<typeof RadixToggleGroup.Root> &
    VariantProps<typeof toggleGroupItemVariants>
>(({ className, variant, shape, size, children, ...props }, ref) => (
    <RadixToggleGroup.Root
        ref={ref}
        className={cn('inline-flex', className)}
        {...props}
    >
        <ToggleGroupContext.Provider value={{ variant, shape }}>
            {children}
        </ToggleGroupContext.Provider>
    </RadixToggleGroup.Root>
));
ToggleGroup.displayName = RadixToggleGroup.Root.displayName;


// The ToggleGroupItem that wraps the Radix Item and applies our styles
const ToggleGroupItem = React.forwardRef<
    React.ElementRef<typeof RadixToggleGroup.Item>,
    React.ComponentPropsWithoutRef<typeof RadixToggleGroup.Item> &
    VariantProps<typeof toggleGroupItemVariants>
>(({ className, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);
    return (
        <RadixToggleGroup.Item
            ref={ref}
            className={cn(
                toggleGroupItemVariants({ variant: context.variant, shape: context.shape }),
                className
            )}
            {...props}
        />
    );
});
ToggleGroupItem.displayName = RadixToggleGroup.Item.displayName;

export { ToggleGroup, ToggleGroupItem };