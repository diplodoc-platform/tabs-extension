/**
 * React hook to access the global TabsController (window[GLOBAL_SYMBOL]).
 * Optionally subscribe to tab switch events via callback. Returns controller methods in stable refs.
 */
import type {SelectedTabEvent, Tab} from '../common';
import type {
    ISelectTabByIdOptions,
    TabsControllerOptions,
    TabsHistory,
} from '../runtime/TabsController';

import {useCallback, useEffect} from 'react';

import {GLOBAL_SYMBOL} from '../common';

export type {Tab};

const getController = () => (typeof window === 'undefined' ? undefined : window[GLOBAL_SYMBOL]);

/** Called when user (or code) switches to another tab; receives tab descriptor and optional element id. */
export type UseDiplodocTabsCallback = (tab: Tab, currentTabId?: string) => void;

/**
 * Access tabs API and optionally listen to tab switch events.
 * Without the runtime, actions do nothing and history getters return empty objects.
 * @param callback - If provided, called on each tab switch (tab, currentTabId).
 * @returns Object with selectTabById, selectTab, configure, restoreTabs, onPageChanged, and persistence helpers.
 */
export function useDiplodocTabs(callback: UseDiplodocTabsCallback | undefined = undefined) {
    useEffect(() => {
        if (!callback) {
            return undefined;
        }

        return getController()?.onSelectTab(({tab, currentTabId}: SelectedTabEvent) => {
            callback(tab, currentTabId);
        });
    }, [callback]);

    return {
        selectTabById: useCallback(
            (tabId: string, options?: ISelectTabByIdOptions) =>
                getController()?.selectTabById(tabId, options),
            [],
        ),
        selectTab: useCallback((tab: Tab) => getController()?.selectTab(tab), []),
        configure: useCallback(
            (options: Partial<TabsControllerOptions>) => getController()?.configure(options),
            [],
        ),
        restoreTabs: useCallback(
            (tabsHistory: TabsHistory) => getController()?.restoreTabs(tabsHistory),
            [],
        ),
        onPageChanged: useCallback(() => getController()?.onPageChanged(), []),
        getTabsFromLocalStorage: useCallback(
            (): TabsHistory => getController()?.getTabsFromLocalStorage() ?? {},
            [],
        ),
        getTabsFromSearchQuery: useCallback(
            (): TabsHistory => getController()?.getTabsFromSearchQuery() ?? {},
            [],
        ),
        getCurrentPageTabHistory: useCallback(
            (tabsHistory: TabsHistory): TabsHistory =>
                getController()?.getCurrentPageTabHistory(tabsHistory) ?? {},
            [],
        ),
        updateLocalStorageWithTabs: useCallback(
            (tabsHistory: TabsHistory) => getController()?.updateLocalStorageWithTabs(tabsHistory),
            [],
        ),
        updateQueryParamWithTabs: useCallback(
            (tabsHistory: TabsHistory) => getController()?.updateQueryParamWithTabs(tabsHistory),
            [],
        ),
    };
}
