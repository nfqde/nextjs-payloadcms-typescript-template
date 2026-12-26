import {P} from './Text';

import type {Meta, StoryObj} from '@storybook/nextjs-vite';

/**
 * Example stories from the project template for the example paragraph `P`.
 * Replace them with one story per text element of the design once the template's example typography is replaced.
 */
const meta = {
    args: {
        $align: 'left',
        children: 'The quick brown fox jumps over the lazy dog'
    },
    argTypes: {
        $align: {
            control: 'inline-radio',
            options: ['left', 'center', 'right']
        }
    },
    component: P,
    tags: ['autodocs']
} satisfies Meta<typeof P>;

export default meta;

/**
 * The `Story` type is a story of this file's meta, with the args of the component it shows.
 * Every story below is typed with it, so its args are checked against the component's props.
 */
type Story = StoryObj<typeof meta>;

export const Paragraph: Story = {args: {$size: 'medium'}};

export const ParagraphCenter: Story = {args: {$align: 'center'}};

export const ParagraphRight: Story = {args: {$align: 'right'}};

export const ParagraphLarge: Story = {args: {$size: 'large'}};

export const ParagraphSmall: Story = {args: {$size: 'small'}};

export const ParagraphTiny: Story = {args: {$size: 'tiny'}};