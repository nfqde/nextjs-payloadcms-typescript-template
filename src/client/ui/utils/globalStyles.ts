import {css} from '@emotion/react';
import {configureFonts, getFontThemeList} from '@nfq/next-fonts';
import {createConfig} from '@nfq/react-grid';

import {globalCss, shadows, themeColors} from 'UI/utils/theme';

import type {Theme} from '@emotion/react';

export const fontDefinitions = configureFonts({
    families: {
        Lato: [
            {
                fontDisplay: 'swap',
                fontStyle: 'normal',
                fontWeight: 'bold',
                preload: true,
                src: '/fonts/lato-bold.woff2'
            },
            {
                fontDisplay: 'swap',
                fontStyle: 'normal',
                fontWeight: 'normal',
                preload: true,
                src: '/fonts/lato-regular.woff2'
            }
        ]
    },
    usages: {
        Headline: 'Lato',
        Paragraph: 'Lato'
    }
});

export const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const;
export const {configType, globalCss: globalGridCss} = createConfig(breakpoints, {
    baseSpacing: 0.4,
    container: {
        xs: 'fluid',
        sm: 'fluid',
        md: 'fluid',
        lg: 'fluid',
        xl: 1140,
        xxl: 1140
    }
});

export const theme: Theme = {
    boxShadows: shadows,
    colors: themeColors,
    fonts: getFontThemeList(fontDefinitions)
};

export const globals = css`
    ${globalCss}

    ${globalGridCss}

    *,
    &::before,
    &::after {
        box-sizing: border-box;
    }

    * {
        -webkit-tap-highlight-color: transparent;
    }

    html {
        font-size: 10px;
        scroll-behavior: smooth;
        scroll-padding-top: 0px;
    }

    html, body {
        background-color: ${themeColors.pageBackground};
        color: ${themeColors.primaryFontColor};
        font-family: ${theme.fonts.Paragraph};
        margin: 0;
        min-height: 100%;
        padding: 0;
        scroll-behavior: smooth;
    }

    #__next {
        min-height: 100%;
    }
`;