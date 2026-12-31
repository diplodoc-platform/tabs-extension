// @vitest-environment node
import {afterEach, expect, it, vi} from 'vitest';

import {GLOBAL_SYMBOL, TabsVariants} from '../src/common';
import {TabsRuntime as renderTabsRuntime, useDiplodocTabs} from '../src/react';

// Exercise the hook and mount effects without requiring the optional React peer.
vi.mock('react', () => ({
    useCallback: (callback: unknown) => callback,
    useEffect: (effect: () => void) => effect(),
}));

afterEach(() => {
    vi.unstubAllGlobals();
});

it('provides empty history and safe actions during SSR', () => {
    const tabs = useDiplodocTabs(vi.fn());
    tabs.selectTabById('example');
    tabs.selectTab({key: 'one', variant: TabsVariants.Regular});
    tabs.configure({});
    tabs.restoreTabs({});
    tabs.onPageChanged();
    tabs.updateLocalStorageWithTabs({});
    tabs.updateQueryParamWithTabs({});
    expect(tabs.getTabsFromLocalStorage()).toEqual({});
    expect(tabs.getTabsFromSearchQuery()).toEqual({});
    expect(tabs.getCurrentPageTabHistory({})).toEqual({});
    expect(renderTabsRuntime()).toBeNull();
});

it('tolerates a missing runtime and resolves the controller when an action is called', () => {
    const browser = {};
    vi.stubGlobal('window', browser);
    expect(renderTabsRuntime()).toBeNull();
    const tabs = useDiplodocTabs(vi.fn());
    const selectTabById = vi.fn();
    Object.assign(browser, {[GLOBAL_SYMBOL]: {selectTabById}});
    tabs.selectTabById('example');
    expect(selectTabById).toHaveBeenCalledWith('example', undefined);
});
