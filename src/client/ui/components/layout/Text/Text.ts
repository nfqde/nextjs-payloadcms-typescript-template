import styled from '@emotion/styled';

import {fontSize, fontWeight, lineHeight} from './utils';

import type {FontSizes} from './utils';
// Template example: the project's text elements (headings, paragraphs) of the design replace this file's content.

/**
 * Example props of the template's paragraph (`<p>`); replace them with the props the design's text elements need.
 * These properties control both the text alignment and font size, allowing for flexibility
 * in text presentation. The `PProps` interface is typically used to manage the visual style
 * of paragraph text in components, ensuring consistency and adaptability to design needs.
 */
interface PProps {
    /**
     * The horizontal text alignment of the paragraph.
     * This property allows text content to be aligned based on the layout or design needs.
     * - `'center'`: Centers the text within its container, often used for emphasizing important information.
     * - `'left'`: Aligns the text to the left, which is the default for most left-to-right languages. This is commonly used for body text.
     * - `'right'`: Aligns the text to the right, which can be useful for right-aligned elements or right-to-left languages.
     */
    $align?: 'center' | 'left' | 'right';
    /**
     * Specifies the font size of the paragraph text. The size is chosen from predefined font size options
     * in the `FontSizes` type, allowing for consistent typography throughout the application. Adjusting
     * the font size improves readability and establishes a visual hierarchy for the text.
     *
     * Available font sizes:
     * - `'large'`: A larger font size, typically used for headers or emphasis.
     * - `'medium'`: The default size for body text or paragraphs.
     * - `'small'`: A smaller font size, often used for secondary text or captions.
     * - `'tiny'`: The smallest font size, useful for footnotes or less prominent text.
     */
    $size?: FontSizes;
}

/**
 * An example paragraph from the project template, not part of a design.
 * Replace it with the design's paragraph and add the design's other text elements (for example `H1` to `H4`) next to it.
 *
 * @param props        The props of the component.
 * @param props.$align Specifies the text alignment within the paragraph, providing layout flexibility and enhancing readability.
 * @param props.$size  Controls the font size, weight, and line height of the paragraph, enabling customization to fit the content's needs.
 * @param props.theme  Access to the application's theme, allowing the component to use theme-specific fonts and potentially other style settings.
 * @returns A styled paragraph component with customizable typography and alignment.
 *
 * @todo Template example: replace it with the typography of the project's design.
 *
 * @example
 * ```tsx
 * const App = () => {
 *    return <P $size="large" $align="center">Hello, World!</P>;
 * };
 * ```
 */
export const P = styled.p<PProps>`
    font-size: ${fontSize};
    font-weight: ${fontWeight};
    line-height: ${lineHeight};
    margin: 0;
    text-align: ${({$align}) => $align};
`;