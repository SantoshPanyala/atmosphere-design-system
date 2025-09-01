// src/stories/DropdownItem.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { DropdownItem } from '../components/DropdownItem';

// We import the Radix Menu components to provide the necessary context in our decorator.
import * as RadixDropdownMenu from '@radix-ui/react-dropdown-menu';

const meta: Meta<typeof DropdownItem> = {
    title: 'Atoms/DropdownItem',
    component: DropdownItem,
    tags: ['autodocs'],
    // This decorator wraps every story in this file with the Dropdown context.
    // This fixes the rendering issue in the Docs page.
    decorators: [
        (Story) => (
            <div className="w-72">
                <RadixDropdownMenu.Root open={true}>
                    <RadixDropdownMenu.Content
                        className="w-full rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0 p-1 shadow-Shadows/shadow200"
                        onFocusOutside={(e) => e.preventDefault()}
                    >
                        <Story />
                    </RadixDropdownMenu.Content>
                </RadixDropdownMenu.Root>
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof DropdownItem>;

// The "Show code" for this story will now correctly display: <DropdownItem>List Item</DropdownItem>
export const Default: Story = {
    name: "State: Default",
    args: {
        children: 'List Item',
    },
};

// This story shows the visual style of the hover/focused state.
export const HoverAndFocus: Story = {
    name: "State: Hover & Focused",
    args: {
        children: 'List Item',
        className: 'bg-List-bg-list-item-hover text-Main-solar-800',
    },
};

// The "Show code" for this story will now correctly display: <DropdownItem disabled>List Item</DropdownItem>
export const Disabled: Story = {
    name: "State: Disabled",
    args: {
        children: 'List Item',
        disabled: true,
    },
};