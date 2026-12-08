import type MarkdownItConstructor from 'markdown-it';

type Token = ReturnType<InstanceType<typeof MarkdownItConstructor>['parse']>[number];

import dd from 'ts-dedent';
import {afterAll, beforeAll, describe, expect, it, vi} from 'vitest';

import * as tabsExtension from '../src/plugin/transform';

import {callPlugin, renderWithTabsPlugin, tokenize} from './utils';
import {base, escaped, nestedTokenTypes, simpleTab, vertical} from './data/tabs';

const defaultContent = [
    '# Create a folder',
    '',
    '{% list tabs %}',
    '',
    '- Python',
    '',
    '  About python',
    '',
    '- Tab with list',
    '  - One',
    '  - Two',
    '',
    '- Tab with list',
    '  1. One',
    '  2. Two',
    '',
    '{% endlist %}',
    '',
    'After tabs',
];

const defaultVerticalContent = [
    '# Create a folder',
    '',
    '{% list tabs radio %}',
    '',
    '- Python',
    '',
    '  About python',
    '',
    '- Tab with list',
    '  - One',
    '  - Two',
    '',
    '- Tab with list',
    '  1. One',
    '  2. Two',
    '',
    '{% endlist %}',
    '',
    'After tabs',
];

const convertAttrsToObject = ({attrs}: Token) =>
    attrs?.reduce((acc: Record<string, string | number>, [name, value]) => {
        acc[name] = value;

        return acc;
    }, {}) || {};

function makeTransform(params?: {
    transformOptions?: Partial<tabsExtension.PluginOptions> & {directiveSyntax?: 'disabled'};
    content?: string[] | string;
}) {
    return callPlugin(
        tabsExtension.transform({
            bundle: false,
            features: {enabledVariants: {radio: true, regular: true}},
            ...params?.transformOptions,
        }),
        tokenize(params?.content || defaultContent),
    );
}

function html(text: string, opts?: tabsExtension.PluginOptions) {
    return renderWithTabsPlugin(text, {
        bundle: false,
        features: {enabledVariants: {radio: true, regular: true}},
        ...opts,
    });
}

describe('plugin', () => {
    it('should convert vertical tabs to correct new token array', () => {
        // ACT
        const {tokens: result} = makeTransform({content: defaultVerticalContent});

        // ASSERT
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        expect(clearJSON).toEqual(vertical);
    });

    it('Should convert to correct new token array', () => {
        // ACT
        const {tokens: result} = makeTransform();

        // ASSERT
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        expect(clearJSON).toEqual(base);
    });

    it('Should use correct attrs', () => {
        // ARRANGE
        const attrs = [
            'data-diplodoc-id',
            'data-diplodoc-key',
            'id',
            'class',
            'role',
            'aria-controls',
            'aria-selected',
            'tabindex',
            'data-diplodoc-is-active',
        ];

        // ACT
        const {tokens: result} = makeTransform();

        // ASSERT
        const tabs = result.filter(({type}) => type === 'tab_open');
        tabs.forEach((tab, i) => {
            const attrsObject = convertAttrsToObject(tab);

            expect(Object.keys(attrsObject)).toEqual(attrs);
            expect(attrsObject['class']).toEqual(
                `yfm-tab yfm-tab-group${i === 0 ? ' active' : ''}`,
            );
            expect(attrsObject['role']).toEqual('tab');
            expect(attrsObject['tabindex']).toEqual(i === 0 ? '0' : '-1');
        });
    });

    it('renders the authored radio selection before the runtime starts', () => {
        const doc = document.implementation.createHTMLDocument();
        doc.body.innerHTML = html(dd`
            {% list tabs radio %}

            - First

              First content

            - Second {selected}

              Second content

            {% endlist %}
        `);

        const tabs = Array.from(doc.querySelectorAll('[role="tab"]'));
        expect(tabs.map((tab) => tab.classList.contains('active'))).toEqual([false, true]);
        expect(tabs.map((tab) => tab.getAttribute('aria-selected'))).toEqual(['false', 'true']);
        expect(tabs.map((tab) => tab.getAttribute('data-diplodoc-is-active'))).toEqual([
            'false',
            'true',
        ]);
        expect(tabs.map((tab) => tab.querySelector('input')?.defaultChecked)).toEqual([
            false,
            true,
        ]);
        expect(
            Array.from(doc.querySelectorAll('[role="tabpanel"]'), (panel) =>
                panel.classList.contains('active'),
            ),
        ).toEqual([false, true]);
    });

    it.each(['regular', 'radio', 'accordion', 'dropdown'] as const)(
        '%s links each panel and its tab label across separate renders',
        (variant) => {
            const markdown = dd`
                {% list tabs ${variant} group=shared %}

                - First {#same}

                  Content 1

                - Second {#same}

                  Content 2

                {% endlist %}
            `;
            const options = {features: {enabledVariants: {[variant]: true}}};
            const doc = document.implementation.createHTMLDocument();
            doc.body.innerHTML =
                renderWithTabsPlugin(markdown, options) + renderWithTabsPlugin(markdown, options);

            const tabs = Array.from(doc.querySelectorAll('[role="tab"]'));
            const panels = Array.from(doc.querySelectorAll('[role="tabpanel"]'));
            const ids = [...tabs, ...panels].map(({id}) => id);

            expect(tabs.map((tab) => tab.getAttribute('data-diplodoc-id'))).toEqual([
                'same',
                'same-1',
                'same',
                'same-1',
            ]);
            expect(tabs.map((tab) => tab.getAttribute('data-diplodoc-key'))).toEqual(
                Array(4).fill('same'),
            );
            expect(panels).toHaveLength(4);
            expect(doc.querySelectorAll('[data-diplodoc-group="shared"]')).toHaveLength(2);
            expect(new Set(ids).size).toBe(8);
            tabs.forEach((tab, index) => {
                const panel = panels[index];
                expect(doc.getElementById(tab.getAttribute('aria-controls') ?? '')).toBe(panel);
                expect(doc.getElementById(panel.getAttribute('aria-labelledby') ?? '')).toBe(tab);
            });
        },
    );

    it('TabPanel structure for regular tabs', () => {
        // ACT
        const {tokens} = makeTransform();

        // ASSERT
        const tabPanels = tokens.filter(({type}) => type === 'tab-panel_open');
        const panelsWithoutAttrs = tabPanels.map(({attrs: _, meta: __, ...rest}) => rest);
        expect(panelsWithoutAttrs).toMatchSnapshot();
    });

    it('TabPanel structure for radio tabs', () => {
        // ACT
        const {tokens} = makeTransform({content: defaultVerticalContent});

        // ASSERT
        const tabPanels = tokens.filter(({type}) => type === 'tab-panel_open');
        const panelsWithoutAttrs = tabPanels.map(({attrs: _, meta: __, ...rest}) => rest);
        expect(panelsWithoutAttrs).toMatchSnapshot();
    });

    it('TabPanel structure for accordion tabs', () => {
        // ACT
        const content = [
            '{% list tabs accordion %}',
            '',
            '- Tab 1',
            '',
            '  Content 1',
            '',
            '- Tab 2',
            '',
            '  Content 2',
            '',
            '{% endlist %}',
        ];

        const {tokens} = makeTransform({
            content,
            transformOptions: {
                features: {enabledVariants: {accordion: true}},
            },
        });

        // ASSERT
        const tabPanels = tokens.filter(({type}) => type === 'tab-panel_open');
        const panelsWithoutAttrs = tabPanels.map(({attrs: _, meta: __, ...rest}) => rest);
        expect(panelsWithoutAttrs).toMatchSnapshot();
    });

    it('TabPanel structure for dropdown tabs', () => {
        // ACT
        const content = [
            '{% list tabs dropdown %}',
            '',
            '- Tab 1',
            '',
            '  Content 1',
            '',
            '- Tab 2',
            '',
            '  Content 2',
            '',
            '{% endlist %}',
        ];

        const {tokens} = makeTransform({
            content,
            transformOptions: {
                features: {enabledVariants: {dropdown: true}},
            },
        });

        // ASSERT
        const tabPanels = tokens.filter(({type}) => type === 'tab-panel_open');
        const panelsWithoutAttrs = tabPanels.map(({attrs: _, meta: __, ...rest}) => rest);
        expect(panelsWithoutAttrs).toMatchSnapshot();
    });

    it('Tab syntax is escaped', () => {
        // ACT
        const {tokens: result} = makeTransform({
            content: ['`{% list tabs %}`'],
        });

        // ASSERT
        expect(result).toEqual(escaped);
    });

    it('Should parse nested tabs', () => {
        // ACT
        const {tokens} = makeTransform({
            content: [
                '{% list tabs %}\n' +
                    '\n' +
                    '- tab1\n' +
                    '\n' +
                    '  content of tab1\n' +
                    '\n' +
                    '  {% list tabs %}\n' +
                    '\n' +
                    '  - nested_tab1\n' +
                    '\n' +
                    '    content of nested tab1\n' +
                    '\n' +
                    '  - nested_tab2\n' +
                    '\n' +
                    '    content of nested tab2\n' +
                    '\n' +
                    '  {% endlist %}\n' +
                    '\n' +
                    '- tab2\n' +
                    '\n' +
                    '  content of tab2\n' +
                    '\n' +
                    '{% endlist %}',
            ],
        });

        // ASSERT
        expect(tokens.map((token) => token.type)).toEqual(nestedTokenTypes);
    });

    it('should keep all tabs and content when a dedented block interrupts the tab list', () => {
        // ACT
        const {tokens} = makeTransform({
            content: [
                '{% list tabs %}',
                '',
                '- Tab 1',
                '',
                '# Heading',
                '',
                '  Tab 1 content',
                '',
                '- Tab 2',
                '',
                '  Tab 2 content',
                '',
                '{% endlist %}',
            ],
        });

        // ASSERT
        const types = tokens.map((token) => token.type);
        expect(types.filter((type) => type === 'tab_open')).toHaveLength(2);

        const firstPanel = types.slice(
            types.indexOf('tab-panel_open'),
            types.indexOf('tab-panel_close'),
        );
        expect(firstPanel).toContain('heading_open');

        expect(types.filter((type) => type === 'tab-panel_open')).toHaveLength(2);

        const contents = tokens
            .filter((token) => token.type === 'inline')
            .map((token) => token.content);
        expect(contents).toEqual(
            expect.arrayContaining(['Heading', 'Tab 1 content', 'Tab 2 content']),
        );
    });

    it('should return valid token stream if content without indentation', () => {
        // ACT
        const {tokens} = makeTransform({
            content: ['{% list tabs %}', '', '- tab1', '', '> quote', '', '{% endlist %}'],
        });

        // ASSERT
        expect(tokens.map((token) => token.type)).toEqual([
            'tabs_open',
            'tab-list_open',
            'tab_open',
            'inline',
            'tab_close',
            'tab-list_close',
            'tab-panel_open',
            'blockquote_open',
            'paragraph_open',
            'inline',
            'paragraph_close',
            'blockquote_close',
            'tab-panel_close',
            'tabs_close',
        ]);
    });

    it('should remove empty tabs', () => {
        // ACT
        const {tokens} = makeTransform({
            content: ['before', '', '{% list tabs %}', '', '', '', '{% endlist %}', '', 'after'],
        });

        // ASSERT
        expect(tokens.map((token) => token.type)).toEqual([
            'paragraph_open',
            'inline',
            'paragraph_close',
            'paragraph_open',
            'inline',
            'paragraph_close',
        ]);
        expect(tokens[1].content).toBe('before');
        expect(tokens[4].content).toBe('after');
    });

    it('should remove tabs with invalid markup inside', () => {
        // ACT
        const {tokens} = makeTransform({
            content: ['{% list tabs %}', '', '> 123', '', '{% endlist %}'],
        });

        // ASSERT
        expect(tokens.map((token) => token.type)).toEqual([]);
    });

    it('should handle simple tab with indents before closing tag', () => {
        const indentsBeforeClosingTag = [
            '# Create a folder',
            '',
            '{% list tabs %}',
            '',
            'aaa',
            '',
            '- Tab with list',
            '',
            'bbb',
            '',
            '   {% endlist %}',
            '',
            'After tabs',
        ];

        const {tokens: result} = makeTransform({content: indentsBeforeClosingTag});

        // ASSERT
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        expect(clearJSON).toEqual(simpleTab);
    });

    it('should handle complex tab with indents before closing tag', () => {
        const indentsBeforeClosingTag = [
            '# Create a folder',
            '',
            '{% list tabs %}',
            '',
            '- Python',
            '',
            '  About python',
            '',
            '- Tab with list',
            '  - One',
            '  - Two',
            '',
            '- Tab with list',
            '  1. One',
            '  2. Two',
            '',
            '   {% endlist %}',
            '',
            'After tabs',
        ];

        const {tokens: result} = makeTransform({content: indentsBeforeClosingTag});

        // ASSERT
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        /*
        We finish collecting tokens for generating tabs as soon as we meet the last {% endlist %} tag.
        If it was created with an indent, then in the current example it will be inside the list,
        and after it there will be two additional closing tokens that we remove. This is expected behavior.
         */
        clearJSON[4].map[1] = 16;
        clearJSON[11].map[1] = 16;

        expect(clearJSON).toEqual(base);
    });

    it('should handle tabs inside a list item', () => {
        const tabsInsideList = dd`
            - Outer list item
            
              {% list tabs %}
            
              - Tab 1
            
                Content of tab 1
            
              - Tab 2
            
                Content of tab 2
            
              {% endlist %}
            
            - Another list item
            `;

        const {tokens: result} = makeTransform({content: tabsInsideList});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    it('should handle tabs inside a last list item', () => {
        const tabsInsideList = dd`
            - First list item

            - Last list item
            
              {% list tabs %}
            
              - Tab 1
            
                Content of tab 1
            
              - Tab 2
            
                Content of tab 2
            
                {% endlist %}
            `;

        const {tokens: result} = makeTransform({content: tabsInsideList});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    it('should handle tabs inside a deep lists depth with indented endlist', () => {
        const tabsInsideLists = dd`
            - list one

              - list two

                - list three

                  - list four

                    - list five
                    
                      {% list tabs %}

                      - tab 1

                        {% endlist %}
            `;

        const {tokens: result} = makeTransform({content: tabsInsideLists});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    it('should handle tabs with list inside and indented endlist', () => {
        const tabsWithListAndIndent = dd`
            {% list tabs %}
            
            - Tab with nested list
            
              - Nested item 1
              - Nested item 2
            
               {% endlist %}
            `;

        const {tokens: result} = makeTransform({content: tabsWithListAndIndent});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    it('should not handle tabs with content after indented endlist', () => {
        const content = dd`
            {% list tabs %}
            
            - Not Tab 1
            
              Content before
            
               {% endlist %}
            
              Content after
            `;

        const {tokens: result} = makeTransform({content});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        const hasTabs = result.some((token) => token.type === 'tabs_open');

        expect(hasTabs).toBe(false);
        expect(clearJSON).toMatchSnapshot();
    });

    it('should not handle tabs when endlist has negative indent ', () => {
        const content = dd`
            - List 1

            - List 2

              {% list tabs %}

              - Tab 1

              Content of tab 1

            - List 3

            {% endlist %}
            `;

        const {tokens: result} = makeTransform({content});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));
        const hasTabs = result.some((token) => token.type === 'tabs_open');

        expect(hasTabs).toBe(false);
        expect(clearJSON).toMatchSnapshot();
    });

    it('should handle multiple tabs with indented endlist', () => {
        const multipleTabs = dd`
            {% list tabs %}
            
            - Tab 1
            
              Content 1
            
            - Tab 2
            
              - List in tab 2
              - Another item
            
            - Tab 3
            
              Content 3
            
               {% endlist %}
            `;

        const {tokens: result} = makeTransform({content: multipleTabs});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    it('should handle tabs inside ordered list with indented endlist', () => {
        const content = dd`
            1. First item

               {% list tabs %}

               - Tab 1

                 Content

                 {% endlist %}
            `;

        const {tokens: result} = makeTransform({content});
        const clearJSON = JSON.parse(JSON.stringify(result.map(({attrs: _, ...item}) => item)));

        expect(clearJSON).toMatchSnapshot();
    });

    describe('options', () => {
        it('should add an extra className to container node', () => {
            // ACT
            const {tokens: result} = makeTransform({
                transformOptions: {
                    containerClasses: 'test_1 test_2',
                },
            });

            // ASSERT
            const tabsContainer = result.filter(({type}) => type === 'tabs_open');
            const attrsObject = convertAttrsToObject(tabsContainer[0]);
            expect(attrsObject['class']).toEqual('yfm-tabs test_1 test_2');
        });

        it('should return the default className for container node', () => {
            // ACT
            const {tokens: result} = makeTransform();

            // ASSERT
            const tabsContainer = result.filter(({type}) => type === 'tabs_open');
            const attrsObject = convertAttrsToObject(tabsContainer[0]);
            expect(attrsObject['class']).toEqual('yfm-tabs');
        });

        it('should return custom runtimeJsPath and runtimeCssPath meta data', () => {
            // ACT
            const result = makeTransform({
                transformOptions: {
                    runtimeJsPath: 'path_1',
                    runtimeCssPath: 'path_2',
                },
            });

            // ASSERT
            expect(result.env).toEqual({
                meta: {
                    script: ['path_1'],
                    style: ['path_2'],
                },
            });
        });

        it('should return default runtimeJsPath and runtimeCssPath meta data', () => {
            // ACT
            const result = makeTransform();

            // ASSERT
            expect(result.env).toEqual({
                meta: {
                    script: ['_assets/tabs-extension.js'],
                    style: ['_assets/tabs-extension.css'],
                },
            });
        });
    });

    describe('tabs groups', () => {
        it('should set a random default group name for the tabs container', () => {
            // ACT
            const {tokens: result} = makeTransform();

            // ASSERT
            const tabs = result.filter(({type}) => type === 'tabs_open');
            const attrsObject = convertAttrsToObject(tabs[0]);
            expect(attrsObject['data-diplodoc-group']).toMatch(/^defaultTabsGroup-[a-z0-9]+$/);
        });

        it('should set a specific group name for the tabs container', () => {
            // ACT
            const {tokens: result} = makeTransform({
                content: [
                    '{% list tabs group=group_1 %}',
                    '',
                    '- Tab with list',
                    '',
                    '{% endlist %}',
                ],
            });

            // ASSERT
            const tabsContainer = result.filter(({type}) => type === 'tabs_open');
            const attrsObject = convertAttrsToObject(tabsContainer[0]);
            expect(attrsObject['data-diplodoc-group']).toEqual('group_1');
        });
    });

    describe('tabs anchors', () => {
        it('should set default anchors for tabs', () => {
            // ACT
            const {tokens: result} = makeTransform();

            // ASSERT
            const tabs = result.filter(({type}) => type === 'tab_open');
            const attrsObject0 = convertAttrsToObject(tabs[0]);
            const attrsObject1 = convertAttrsToObject(tabs[1]);
            const attrsObject2 = convertAttrsToObject(tabs[2]);

            expect(result[result.indexOf(tabs[0]) + 1]?.children?.[0]?.content).toEqual('Python');
            expect(result[result.indexOf(tabs[1]) + 1]?.children?.[0]?.content).toEqual(
                'Tab with list',
            );
            expect(result[result.indexOf(tabs[2]) + 1]?.children?.[0]?.content).toEqual(
                'Tab with list',
            );
            expect(attrsObject0['data-diplodoc-id']).toEqual('python');
            expect(attrsObject1['data-diplodoc-id']).toEqual('tab-with-list');
            expect(attrsObject2['data-diplodoc-id']).toEqual('tab-with-list-1');
            expect(attrsObject0['data-diplodoc-key']).toEqual('python');
            expect(attrsObject1['data-diplodoc-key']).toEqual('tab-with-list');
            expect(attrsObject2['data-diplodoc-key']).toEqual('tab-with-list');
            expect(attrsObject0['data-diplodoc-is-active']).toEqual('true');
            expect(attrsObject1['data-diplodoc-is-active']).toEqual('false');
            expect(attrsObject2['data-diplodoc-is-active']).toEqual('false');
        });

        it('should set custom anchors for tabs', () => {
            // ACT
            const {tokens: result} = makeTransform({
                content: [
                    '{% list tabs %}',
                    '',
                    '- Python {#my-tab}',
                    '',
                    '- Java {#my-tab}',
                    '',
                    '{% endlist %}',
                ],
            });

            // ASSERT
            const tabs = result.filter(({type}) => type === 'tab_open');

            const attrsObject0 = convertAttrsToObject(tabs[0]);
            const attrsObject1 = convertAttrsToObject(tabs[1]);

            expect(result[result.indexOf(tabs[0]) + 1]?.children?.[0]?.content).toEqual('Python');
            expect(result[result.indexOf(tabs[1]) + 1]?.children?.[0]?.content).toEqual('Java');
            expect(attrsObject0['data-diplodoc-id']).toEqual('my-tab');
            expect(attrsObject1['data-diplodoc-id']).toEqual('my-tab-1');
            expect(attrsObject0['data-diplodoc-key']).toEqual('my-tab');
            expect(attrsObject1['data-diplodoc-key']).toEqual('my-tab');
        });

        it('should process tabs with special letters', () => {
            // ACT
            const {tokens: result} = makeTransform({
                content: [
                    '{% list tabs %}',
                    '',
                    '',
                    '- C#',
                    '',
                    '',
                    '- C++',
                    '',
                    '',
                    '{% endlist %}',
                ],
            });

            // ASSERT
            const tabs = result.filter(({type}) => type === 'tab_open');
            const attrsObject0 = convertAttrsToObject(tabs[0]);
            const attrsObject1 = convertAttrsToObject(tabs[1]);

            expect(result[result.indexOf(tabs[0]) + 1]?.children?.[0]?.content).toEqual('C#');
            expect(result[result.indexOf(tabs[1]) + 1]?.children?.[0]?.content).toEqual('C++');
            expect(attrsObject0['data-diplodoc-id']).toEqual('c');
            expect(attrsObject1['data-diplodoc-id']).toEqual('c-1');
            expect(attrsObject0['data-diplodoc-key']).toEqual('c-u23');
            expect(attrsObject1['data-diplodoc-key']).toEqual('c-u2b-u2b');
        });
    });

    describe('html snapshots', () => {
        beforeAll(() => {
            let i = 0;
            const values = [
                0.123456789, 0.987654321, 0.678912345, 0.214365879, 0.456789123, 0.123789456,
            ];

            vi.spyOn(global.Math, 'random').mockImplementation(() => values[i++ % values.length]);
        });

        afterAll(() => {
            vi.spyOn(global.Math, 'random').mockRestore();
        });

        it('should render common tabs', () => {
            expect(
                html(
                    dd`
                    {% list tabs %}

                    - Tab 1

                      Content of tab 1

                    - Tab 2

                      Content of tab 2

                    {% endlist %}
                `,
                ),
            ).toMatchSnapshot();
        });

        it('should render radio tabs', () => {
            expect(
                html(
                    dd`
                    {% list tabs radio %}

                    - Radio 1

                      Content of radio 1

                    - Radio 2

                      Content of radio 2

                    {% endlist %}
                `,
                ),
            ).toMatchSnapshot();
        });
    });

    describe('bundle / onBundle', () => {
        it('calls onBundle with runtime paths when bundle is enabled', () => {
            const onBundle = vi.fn();

            renderWithTabsPlugin(defaultContent, {bundle: true, onBundle});

            expect(onBundle).toHaveBeenCalledWith(
                {
                    runtimeJsPath: '_assets/tabs-extension.js',
                    runtimeCssPath: '_assets/tabs-extension.css',
                    output: '.',
                },
                expect.any(Set),
            );
        });

        it('does not call onBundle when bundle is disabled', () => {
            const onBundle = vi.fn();

            renderWithTabsPlugin(defaultContent, {bundle: false, onBundle});

            expect(onBundle).not.toHaveBeenCalled();
        });
    });
});
