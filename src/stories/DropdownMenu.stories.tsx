// src/stories/DropdownMenu.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
} from '../components/DropdownMenu';
import { Button } from '../components/Button';
import { IconCheck, IconUser, IconCreditCard, IconSettings, IconFile } from '@tabler/icons-react';
import { cn } from '../utils';

// --- Static Version for Docs ---
const StaticDropdownMenu = ({ children }: { children: React.ReactNode }) => (
    <div className="w-72 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200">
        {children}
    </div>
);
const StaticDropdownItem = ({ children, className, icon, helperText, trailingText, selected, checkbox, checked }: {
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
    helperText?: string;
    trailingText?: string;
    selected?: boolean;
    checkbox?: boolean;
    checked?: boolean;
}) => (
    <div className={cn(
        'flex items-center justify-between rounded-md px-3 py-2 text-base font-medium font-sans',
        selected ? 'text-Main-solar-800 bg-List-bg-list-item-hover' : 'text-Text-text-primary',
        className
    )}>
        <div className="flex items-center gap-2">
            {icon && <div className="h-4 w-4 text-Icon-icon-secondary">{icon}</div>}
            {checkbox && (
                <div className={cn("flex h-4 w-4 items-center justify-center rounded border border-Stroke-stroke-input-default bg-Stroke-stroke-checkbox-default", checked && "border-Main-solar-800 bg-Main-solar-100")}>
                    {checked && <IconCheck className="h-3.5 w-3.5 text-black" />}
                </div>
            )}
            <div className="flex items-baseline gap-2">
                <span>{children}</span>
                {helperText && <span className="font-sans text-sm font-medium text-Text-text-helper">{helperText}</span>}
            </div>
        </div>
        {trailingText && <span className="font-sans text-sm font-medium text-Text-text-helper">{trailingText}</span>}
        {selected && !checkbox && <IconCheck className="h-4 w-4 text-Text-text-main" />}
    </div>
);
// --- End Static Version ---


const meta: Meta<typeof DropdownMenu> = {
    title: 'Components/DropdownMenu',
    component: DropdownMenu,
    tags: ['autodocs'],
};
export default meta;

type Story = StoryObj;

// ================================================================================================
// DOCS STORIES (SIMPLE & STATIC)
// ================================================================================================

export const SelectableListVisual: Story = {
    name: "Docs | Default Selectable",
    render: () => (
        <StaticDropdownMenu>
            <StaticDropdownItem>Travel</StaticDropdownItem>
            <StaticDropdownItem selected={true}>Education</StaticDropdownItem>
        </StaticDropdownMenu>
    ),
};

export const WithLeadingIconsVisual: Story = {
    name: "Docs | With Leading Icons",
    render: () => (
        <StaticDropdownMenu>
            <StaticDropdownItem icon={<IconUser />}>Profile</StaticDropdownItem>
            <StaticDropdownItem icon={<IconCreditCard />}>Billing</StaticDropdownItem>
        </StaticDropdownMenu>
    ),
};

export const WithCheckboxVisual: Story = {
    name: "Docs | With Checkbox",
    render: () => (
        <StaticDropdownMenu>
            <StaticDropdownItem checkbox checked>Comments</StaticDropdownItem>
            <StaticDropdownItem checkbox>Mentions</StaticDropdownItem>
        </StaticDropdownMenu>
    ),
};


// ================================================================================================
// CANVAS STORY (INTERACTIVE PLAYGROUND)
// ================================================================================================

export const InteractivePlayground: Story = {
    name: "Canvas | Interactive Playground",
    render: () => {
        const [radioSelected, setRadioSelected] = React.useState('education');
        const [trailingSelected, setTrailingSelected] = React.useState('education');
        const [checkedItems, setCheckedItems] = React.useState<{ [key: string]: boolean }>({ travel: true, education: false, government: true });

        const shortList = ['Travel', 'Entertainment', 'Education'];
        const longList = ['Travel', 'Entertainment', 'Education', 'Government', 'Nonprofit', 'Economic', 'Art', 'Science'];

        return (
            <div className="flex flex-wrap gap-x-8 gap-y-16 p-8 items-start">

                <div className="flex flex-col gap-4">
                    <h3 className="font-bold font-heading text-lg">Default Selectable</h3>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Non-Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent disableScrolling>
                            <DropdownMenuRadioGroup value={radioSelected} onValueChange={setRadioSelected}>
                                {shortList.map(item => (<DropdownMenuRadioItem key={item} value={item.toLowerCase()}>{item}</DropdownMenuRadioItem>))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuRadioGroup value={radioSelected} onValueChange={setRadioSelected}>
                                {longList.map(item => (<DropdownMenuRadioItem key={item} value={item.toLowerCase()}>{item}</DropdownMenuRadioItem>))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="font-bold font-heading text-lg">With Leading Icon</h3>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Non-Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent disableScrolling>
                            <DropdownMenuItem leadingIcon={<IconUser />}>Profile</DropdownMenuItem>
                            <DropdownMenuItem leadingIcon={<IconCreditCard />}>Billing</DropdownMenuItem>
                            <DropdownMenuItem leadingIcon={<IconSettings />}>Settings</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent>
                            {longList.map(item => (<DropdownMenuItem key={item} leadingIcon={<IconFile />}>{item}</DropdownMenuItem>))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="font-bold font-heading text-lg">With Trailing Text</h3>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Non-Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent disableScrolling>
                            {shortList.map(item => (
                                <DropdownMenuItem key={item} selected={trailingSelected === item.toLowerCase()} onClick={() => setTrailingSelected(item.toLowerCase())} trailingText={`meta`}>{item}</DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="flex flex-col gap-4">
                    <h3 className="font-bold font-heading text-lg">With Checkbox</h3>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild><Button label="Open Non-Scrollable" /></DropdownMenuTrigger>
                        <DropdownMenuContent disableScrolling>
                            <DropdownMenuCheckboxItem checked={checkedItems.travel} onCheckedChange={(c) => setCheckedItems(p => ({...p, travel: !!c}))}>Comments</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked={checkedItems.education} onCheckedChange={(c) => setCheckedItems(p => ({...p, education: !!c}))}>Mentions</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        );
    },
};