// src/stories/ScrollArea.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from '../components/ScrollArea';

const meta: Meta<typeof ScrollArea> = {
    title: 'Atoms/ScrollArea',
    component: ScrollArea,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ScrollArea>;

const Tag = ({ children }: { children: React.ReactNode }) => (
    <div className="text-sm p-2 border-b border-Stroke-stroke-divider-default font-sans text-Text-text-primary">
        {children}
    </div>
);

export const Default: Story = {
    name: 'Interactive Scroll Area',
    render: (args) => (
        <ScrollArea className="h-52 w-48 rounded-md border border-Stroke-stroke-input-default bg-Neutral-grey-0" {...args}>
            <div className="p-2">
                <h4 className="mb-2 text-sm font-bold font-heading text-Text-text-primary">
                    Scrollable List
                </h4>
                {Array.from({ length: 30 }).map((_, i) => (
                    <Tag key={i}>List Item {i + 1}</Tag>
                ))}
            </div>
        </ScrollArea>
    ),
};