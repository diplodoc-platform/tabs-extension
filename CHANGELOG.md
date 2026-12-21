# Changelog

## [4.0.2](https://github.com/diplodoc-platform/tabs-extension/compare/v4.0.1...v4.0.2) (2026-12-21)


### Bug Fixes

* **parser:** preserve the source markup of tab groups ([c4612b8](https://github.com/diplodoc-platform/tabs-extension/commit/c4612b8bbd50a6d95ebb69fd09de594c00f68c4a))

## [4.0.1](https://github.com/diplodoc-platform/tabs-extension/compare/v4.0.0...v4.0.1) (2026-12-09)


### Bug Fixes

* **tabs:** keep restored radio selection open ([ebe1b60](https://github.com/diplodoc-platform/tabs-extension/commit/ebe1b6034165da2c652bcd817a34ba22d9e84203))
* **tabs:** synchronize radio lists from the selected copy ([ff87d09](https://github.com/diplodoc-platform/tabs-extension/commit/ff87d09648851eaf46ae4f6ed1b97ef12fd6399c))
* **tabs:** synchronize radio state after browser history restoration ([b2bffb2](https://github.com/diplodoc-platform/tabs-extension/commit/b2bffb2bcc09a1adcd1dd3e2d29de9c7b392e00a))

## [4.0.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.8...v4.0.0) (2026-11-26)


### ⚠ BREAKING CHANGES

* **tabs:** The plugin now uses the new @diplodoc/utils major and its public Markdown-it host types.

### Features

* **tabs:** support colon directives and expose source boundaries ([e79e344](https://github.com/diplodoc-platform/tabs-extension/commit/e79e34433affd6ddd54a824abeee08bc941284d8))


### Bug Fixes

* **tabs:** link tab labels and synchronize dropdown selection ([573e1e9](https://github.com/diplodoc-platform/tabs-extension/commit/573e1e919c434be6fef341397f03bb8824acbb39))
* **tabs:** require the native Markdown-it 15 host ([c352f0d](https://github.com/diplodoc-platform/tabs-extension/commit/c352f0d4f01960a47f9f5eafb0f1820c6b5b1284))
* **tabs:** support mixed Markdown-it hosts and portable declarations ([d467355](https://github.com/diplodoc-platform/tabs-extension/commit/d467355483b68c170b8b5e7830526995cd018e08))

## [3.10.8](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.7...v3.10.8) (2026-11-26)


### Bug Fixes

* **ci:** accept the shared lock workflow condition ([84326f1](https://github.com/diplodoc-platform/tabs-extension/commit/84326f1c7a4dd8bd81c207facf3f073496d6f548))
* **ci:** use explicit indentation in lock workflow assertion ([7855d1b](https://github.com/diplodoc-platform/tabs-extension/commit/7855d1b908abdc1cf8e6707ec19dd3f4445813ec))

## [3.10.7](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.6...v3.10.7) (2026-08-14)


### Bug Fixes

* **tabs:** shorten localized tab URLs #DOCSTOOLS-4657 ([b6dfd37](https://github.com/diplodoc-platform/tabs-extension/commit/b6dfd370f8d6de10026f6baabc0b0e98418bf815))

## [3.10.6](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.5...v3.10.6) (2026-08-07)


### Bug Fixes

* Upgrade typescript to 5.9.3 DOCSTOOLS-6357 ([337c78b](https://github.com/diplodoc-platform/tabs-extension/commit/337c78b47ac425221641b8e4b608fff63a6391b4))
* Upgrade typescript to 6.0.3 DOCSTOOLS-6359 ([fe2d3d5](https://github.com/diplodoc-platform/tabs-extension/commit/fe2d3d5ef8654a8e9cc1d6a41f0d5720a86e5145))

## [3.10.5](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.4...v3.10.5) (2026-07-27)


### Bug Fixes

* keep tab content when tab list is interrupted by a dedented block ([305776c](https://github.com/diplodoc-platform/tabs-extension/commit/305776c66c028b4cc6fd048c2424c23a02c2cbf8))

## [3.10.4](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.3...v3.10.4) (2026-07-24)


### Bug Fixes

* skip warn ([#142](https://github.com/diplodoc-platform/tabs-extension/issues/142)) ([857465e](https://github.com/diplodoc-platform/tabs-extension/commit/857465e876561e0395df4e883b8044a06dd942a2))

## [3.10.3](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.2...v3.10.3) (2026-07-22)


### Bug Fixes

* **deps:** Update dev:@diplodoc/utils@2.3.5 ([#145](https://github.com/diplodoc-platform/tabs-extension/issues/145)) ([d977c15](https://github.com/diplodoc-platform/tabs-extension/commit/d977c15972acee8542b7a324d71c412b9a312604))
* update react ([#139](https://github.com/diplodoc-platform/tabs-extension/issues/139)) ([a38d62a](https://github.com/diplodoc-platform/tabs-extension/commit/a38d62ae84fbd590645e3c7e0cf9983b1fe7566b))

## [3.10.2](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.1...v3.10.2) (2026-07-06)


### Bug Fixes

* fixed dropdown id ([9a5fe70](https://github.com/diplodoc-platform/tabs-extension/commit/9a5fe70bb866ca5cc7ebc4ecec65d7e7549408af))

## [3.10.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.10.0...v3.10.1) (2026-05-28)


### Bug Fixes

* **deps:** updated node to 24 ([#127](https://github.com/diplodoc-platform/tabs-extension/issues/127)) ([43a26e8](https://github.com/diplodoc-platform/tabs-extension/commit/43a26e839ac64d8016665280838d413dd003c44e))

## [3.10.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.9.0...v3.10.0) (2026-04-24)


### Features

* use generateID from utils DOCSTOOLS-5561 ([f5c3a25](https://github.com/diplodoc-platform/tabs-extension/commit/f5c3a25a298962e9bf670d4bb2a6a397bd5cbdfc))


### Bug Fixes

* Update infra to 1.14.1 ([5353b1f](https://github.com/diplodoc-platform/tabs-extension/commit/5353b1f023831480c3126cf12b866a359a23ecb6))

## [3.9.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.8.0...v3.9.0) (2026-01-28)


### Features

* add map attribute to tab-panel tokens ([f2c2464](https://github.com/diplodoc-platform/tabs-extension/commit/f2c2464ec2c4bdbbe2a41e8d67aa4fc555315f4e))

## [3.8.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.6...v3.8.0) (2025-12-17)


### Features

* **plugin:** improve parsing of endlist token ([#107](https://github.com/diplodoc-platform/tabs-extension/issues/107)) ([1af4dd1](https://github.com/diplodoc-platform/tabs-extension/commit/1af4dd121e47199c1709532b4ed0a2fe394fd897))

## [3.7.6](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.5...v3.7.6) (2025-12-11)


### Bug Fixes

* style for accrodion ([#104](https://github.com/diplodoc-platform/tabs-extension/issues/104)) ([01a359c](https://github.com/diplodoc-platform/tabs-extension/commit/01a359ce3849f076f763b83d15b1f38f84e1d06a))

## [3.7.5](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.4...v3.7.5) (2025-11-18)


### Bug Fixes

* fixed circle position ([#100](https://github.com/diplodoc-platform/tabs-extension/issues/100)) ([0ae3456](https://github.com/diplodoc-platform/tabs-extension/commit/0ae3456ce993817b199e3e5ea27a7ebaa15a7d95))

## [3.7.4](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.3...v3.7.4) (2025-11-05)


### Bug Fixes

* add media for accordion ([501c8f9](https://github.com/diplodoc-platform/tabs-extension/commit/501c8f9e19bcd1b9f2dccef0359d8f202c3ccfc6))

## [3.7.3](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.2...v3.7.3) (2025-10-24)


### Bug Fixes

* Fix hidden tabs height ([6d2cee3](https://github.com/diplodoc-platform/tabs-extension/commit/6d2cee38d8e11f7da79f4047a0be572272bb44ab))
* fix width in accordion ([#96](https://github.com/diplodoc-platform/tabs-extension/issues/96)) ([e95925e](https://github.com/diplodoc-platform/tabs-extension/commit/e95925ec7ec7eb236e7a07fa261653956bb8e0e3))
* update version actions, node 22 ([cda3722](https://github.com/diplodoc-platform/tabs-extension/commit/cda3722fa2a41cadf7896e017ab49bf66536547d))

## [3.7.2](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.1...v3.7.2) (2025-03-17)


### Bug Fixes

* unnecessary url update ([#91](https://github.com/diplodoc-platform/tabs-extension/issues/91)) ([b851fcc](https://github.com/diplodoc-platform/tabs-extension/commit/b851fcc2da7faf955fd3268375c8d4e4e916a908))

## [3.7.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.7.0...v3.7.1) (2025-03-11)


### chore

* readme ([#89](https://github.com/diplodoc-platform/tabs-extension/issues/89)) ([e4158bb](https://github.com/diplodoc-platform/tabs-extension/commit/e4158bb4f08c87f4a975e3088ce1a106461548bb))


### Bug Fixes

* tabs effects ([#88](https://github.com/diplodoc-platform/tabs-extension/issues/88)) ([38ea135](https://github.com/diplodoc-platform/tabs-extension/commit/38ea135f4149df32b1b93abb7de8cbe8d36951b5))
* window error 500 ([#86](https://github.com/diplodoc-platform/tabs-extension/issues/86)) ([451c116](https://github.com/diplodoc-platform/tabs-extension/commit/451c116849356dace3c649043f1324d2ed8b0409))

## [3.7.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.6.1...v3.7.0) (2025-03-07)


### Features

* TabsRuntime ([#84](https://github.com/diplodoc-platform/tabs-extension/issues/84)) ([d5af711](https://github.com/diplodoc-platform/tabs-extension/commit/d5af7115ef5fff1dbb50a2a990209ce797098140))

## [3.6.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.6.0...v3.6.1) (2025-03-05)


### Bug Fixes

* prune redundant list styles ([83480b7](https://github.com/diplodoc-platform/tabs-extension/commit/83480b75a0baffa5ff5518ce34f90ee8f33d8a74))

## [3.6.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.5.1...v3.6.0) (2025-03-04)


### Features

* added support for React 19 in peerDependencies ([df44998](https://github.com/diplodoc-platform/tabs-extension/commit/df4499865c852164947672427a5f1eae7ab2d2f7))
* save and restore grouped tabs selection ([#78](https://github.com/diplodoc-platform/tabs-extension/issues/78)) ([749a20b](https://github.com/diplodoc-platform/tabs-extension/commit/749a20b0daaf145e28e469ccde2228c89d549c19))
* **tests:** typechecking and tests debugging correct ([317c0da](https://github.com/diplodoc-platform/tabs-extension/commit/317c0dad275bfa1e8a62e4beda672124ce29e454))

## [3.5.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.5.0...v3.5.1) (2024-10-22)


### Bug Fixes

* **package:** add exports for runtime styles ([67b4c2d](https://github.com/diplodoc-platform/tabs-extension/commit/67b4c2d7b87608cfed3ca33c163fc34a2653006a))

## [3.5.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.4.0...v3.5.0) (2024-10-21)


### Features

* support render flags ([7a06347](https://github.com/diplodoc-platform/tabs-extension/commit/7a0634704b006a6cf098251ad4aaf1e6e6c1207a))
* support select and accordeon, refactor extension ([a4537c3](https://github.com/diplodoc-platform/tabs-extension/commit/a4537c33fd263e7ffb1fdb6031c223ba293828ee))


### Bug Fixes

* add radio to default eanbled ([53e3036](https://github.com/diplodoc-platform/tabs-extension/commit/53e30364f5d4cb9d12b93dcf1f0a624c671283cf))

## [3.4.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.3.2...v3.4.0) (2024-09-25)


### Features

* **plugin:** improve names of token types and added missing closing token for label ([74237f8](https://github.com/diplodoc-platform/tabs-extension/commit/74237f83cffb00ceb6237a2af67452e3d1ce33c9))

## [3.3.2](https://github.com/diplodoc-platform/tabs-extension/compare/v3.3.1...v3.3.2) (2024-09-20)


### Bug Fixes

* bump lint plugin ([2d34cb3](https://github.com/diplodoc-platform/tabs-extension/commit/2d34cb3d9e15dc32b98bdd4122d376df2b4276fc))
* jest ts config path ([b4c775c](https://github.com/diplodoc-platform/tabs-extension/commit/b4c775cfa83751eaa5a8942f5da35ca37965a2ee))
* parsing arguments ([a965482](https://github.com/diplodoc-platform/tabs-extension/commit/a9654829111ed8fe217ecc1d5ac64b3ecc8c84cf))

## [3.3.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.3.0...v3.3.1) (2024-09-04)


### Bug Fixes

* handle closing tag with indent ([7af6f57](https://github.com/diplodoc-platform/tabs-extension/commit/7af6f570282fb1688158d11ff25ed6473381a103))

## [3.3.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.2.0...v3.3.0) (2024-08-20)


### Features

* support initial and hide ([3b59a67](https://github.com/diplodoc-platform/tabs-extension/commit/3b59a67951face2527fce0a9cd8645fe10d5eb9d))

## [3.2.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.1.1...v3.2.0) (2024-07-24)


### Features

* add keyboard navigation for up/down arrow keys ([d36f6b6](https://github.com/diplodoc-platform/tabs-extension/commit/d36f6b625975c76526e88c4bce65e786b2e9f2bf))

## [3.1.1](https://github.com/diplodoc-platform/tabs-extension/compare/v3.1.0...v3.1.1) (2024-07-12)


### Bug Fixes

* fixed parsing of tab contents without indentation ([f5f4b86](https://github.com/diplodoc-platform/tabs-extension/commit/f5f4b86105cfb273be9673e92a23c44b61c7b556))

## [3.1.0](https://github.com/diplodoc-platform/tabs-extension/compare/v3.0.0...v3.1.0) (2024-07-05)


### Features

* add group support ([911752c](https://github.com/diplodoc-platform/tabs-extension/commit/911752c40102d88c9daff8f4e30f721a46cb635c))

## [3.0.0](https://github.com/diplodoc-platform/tabs-extension/compare/v2.2.1...v3.0.0) (2024-07-02)


### ⚠ BREAKING CHANGES

* Prop "radio" is new way to render radio buttons. "vertical" is not supported anymore.

### Features

* rename vertical to radio prop ([70fe497](https://github.com/diplodoc-platform/tabs-extension/commit/70fe4970dad9c07d6be3349df4355781ac731be0))

## [2.2.1](https://github.com/diplodoc-platform/tabs-extension/compare/v2.2.0...v2.2.1) (2024-06-25)


### Bug Fixes

* **example:** fixed build error ([9f314fb](https://github.com/diplodoc-platform/tabs-extension/commit/9f314fbc4f7643988c56277befafc5004b023fca))
* remove forgotten comment ([cd81bc6](https://github.com/diplodoc-platform/tabs-extension/commit/cd81bc640b3941954c3165a332a98faa0a8020b0))

## [2.2.0](https://github.com/diplodoc-platform/tabs-extension/compare/v2.1.2...v2.2.0) (2024-06-11)


### Features

* add vertical tabs ([d686a01](https://github.com/diplodoc-platform/tabs-extension/commit/d686a0198505a99baece2059ba49ba9a19307ffe))

## [2.1.2](https://github.com/diplodoc-platform/tabs-extension/compare/v2.1.1...v2.1.2) (2024-04-26)


### Bug Fixes

* added `position: relative` to tab-panel ([c15da34](https://github.com/diplodoc-platform/tabs-extension/commit/c15da346b15484be62041bce3a8ad4c6d14bef35))

## [2.1.1](https://github.com/diplodoc-platform/tabs-extension/compare/v2.1.0...v2.1.1) (2024-03-14)


### Bug Fixes

* remove jsdom and use jest jsdom environment ([f0aeab8](https://github.com/diplodoc-platform/tabs-extension/commit/f0aeab8d975b60fa21878394700becf17134398e))

## [2.1.0](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.18...v2.1.0) (2024-03-11)


### Features

* added roving tabindex ([d37c36e](https://github.com/diplodoc-platform/tabs-extension/commit/d37c36e34bd2754213f087197d7083384e95294f))


### Bug Fixes

* add .idea folder ot gitignore ([3e0eef6](https://github.com/diplodoc-platform/tabs-extension/commit/3e0eef6e45f08fff47b8c4c885b74fda2bf895ff))
* example with nestedtabs ([eb3c920](https://github.com/diplodoc-platform/tabs-extension/commit/eb3c920f6617288f191cb0d75fd526a55ab88a9c))
* example with nestedtabs ([13afb7c](https://github.com/diplodoc-platform/tabs-extension/commit/13afb7c85d1db2c1dadd8ac6b755a70be7fedfa7))
* lint fix ([16196a9](https://github.com/diplodoc-platform/tabs-extension/commit/16196a951d95837af81d5257c3a1c6f611398e3e))
* rename ([607ac58](https://github.com/diplodoc-platform/tabs-extension/commit/607ac58adbb95126fe85593d6970eee40508ca64))
* rename ([e2bb1cc](https://github.com/diplodoc-platform/tabs-extension/commit/e2bb1cc8a0061945d96e66f6a7a7664306800648))

## [2.0.18](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.17...v2.0.18) (2024-02-22)


### Bug Fixes

* trigger release ([dcbe704](https://github.com/diplodoc-platform/tabs-extension/commit/dcbe70462d2a02330257fa4325c0cdaa20d81f20))

## [2.0.17](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.16...v2.0.17) (2024-02-08)


### Bug Fixes

* Fix tabs opening ([90f7524](https://github.com/diplodoc-platform/tabs-extension/commit/90f752492debc2cb520187dd3b637ab864f9a3b0))

## [2.0.16](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.15...v2.0.16) (2024-02-07)


### Bug Fixes

* Invalid group selection for nested tabs ([5910a7f](https://github.com/diplodoc-platform/tabs-extension/commit/5910a7fea4e9e29e21b8e84c3fb8708d8090f290))
* Long hidden tabs extends visual space ([d901dba](https://github.com/diplodoc-platform/tabs-extension/commit/d901dba8545fc4b8e549235bc8ef63c275b05dc7))

## [2.0.15](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.14...v2.0.15) (2023-12-12)


### Bug Fixes

* Fix node_modules structure ([610931e](https://github.com/diplodoc-platform/tabs-extension/commit/610931e00ef8b72db3926b402e3c2b42e3669753))
* Fix peer deps ([3527939](https://github.com/diplodoc-platform/tabs-extension/commit/3527939599f646c623de5508abec189614a64c4d))
* Update prettier ([e301c68](https://github.com/diplodoc-platform/tabs-extension/commit/e301c68d041420a0837e752530098982a79f0cc1))

## [2.0.14](https://github.com/diplodoc-platform/tabs-extension/compare/v2.0.13...v2.0.14) (2023-12-11)


### Bug Fixes

* Change hidden tabs rendering mode ([8b248fc](https://github.com/diplodoc-platform/tabs-extension/commit/8b248fce4519d74541398d94ae913e16db2132ad))
