import styled from '@emotion/styled';

import {themeColors} from 'UI/utils/theme';

import type {Meta, StoryObj} from '@storybook/nextjs-vite';

/**
 * A simple component that displays the theme colors.
 *
 * @returns The rendered component.
 */
const ColorGrid = () => {
    const baseNames = Object.keys(themeColors);
    const baseValues = Object.values(themeColors);

    return (
        <>
            <Headline>Theme Colors</Headline>
            <Grid>
                {baseNames.map((name, index) => (
                    <ColorDisplay key={name}>
                        <Color $color={baseValues[index]} />
                        <Text>{name}</Text>
                    </ColorDisplay>
                ))}
            </Grid>
        </>
    );
};

const Headline = styled.h1`
    font-family: ${({theme}) => theme.fonts.Paragraph};
    font-size: 2.2rem;
`;

const Grid = styled.div`
    align-items: stretch;
    display: grid;
    grid-gap: 2rem;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    justify-items: center;
    padding: 1rem;
    width: 100%;
`;

const ColorDisplay = styled.div`
    align-items: center;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    justify-content: space-between;
    width: 100%;
`;

interface ColorProps {
    $color: string;
}

const Color = styled.div<ColorProps>`
    aspect-ratio: 1 / 1;
    background-color: ${({$color}) => $color};
    width: 100%;
`;

const Text = styled.span`
    font-family: ${({theme}) => theme.fonts.Paragraph};
    font-size: 1.2rem;
`;

const meta = {component: ColorGrid} satisfies Meta<typeof ColorGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Colors: Story = {};