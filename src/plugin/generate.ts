import type {StateCore, Token} from './markdown-it';
import type {RuntimeTab} from './types';
import type {TabsGenerationProps} from './variants/types';

import {assignTabKeys} from './utils';
import {generateTokensByType} from './variants';

/**
 * Generate markdown-it tokens for a tabs block based on the chosen variant.
 * Delegates to the variant-specific generator (regular, radio, dropdown, accordion).
 * @param tabs - Parsed tab items
 * @param state - MarkdownIt state
 * @param props - Generation options (containerClasses, tabsGroup, runId, variant)
 * @returns Token array for the block
 */
export function generateTabsTokens(
    tabs: RuntimeTab[],
    state: StateCore,
    props: TabsGenerationProps,
): Token[] {
    assignTabKeys(tabs);

    const tokens = generateTokensByType(props.variant)(tabs, state, props);

    return tokens;
}
