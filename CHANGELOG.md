# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Document the Ads resource and its ten operations.

### Fixed

- Serialize Ads and Ad Groups targeting analytics array parameters in Pinterest's comma-separated format.
- Limit Ad Groups analytics options to the operations that send them.
- Accept catalog product group requests in Create Ad Preview.

## [v0.4.0](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/compare/v0.3.0...v0.4.0) - 2026-12-05

### Merged

- feat(campaign): add campaign management and analytics operations [`#27`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/27)
- feat: add AB Test resource with list, create, get, and update operations [`#26`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/26)

### Commits

- Release chores [`60164bc`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/60164bc065e8270067d3879d10d84f3ed3f748a6)
- Release 0.4.0 [`a0c8041`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/a0c80416636e34e8af4c54466fce2a94aaf1fb8c)

## [v0.3.0](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/compare/v0.2.0...v0.3.0) - 2026-11-29

### Merged

- feat: add Ad Account resource and fix listLinkedBusinesses request builder [`#25`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/25)
- fix: omit null fields from media library asset updates [`#24`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/24)
- feat: add Media Library resource with 5 operations [`#23`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/23)

### Commits

- docs: add Pinterest agent skills for resource implementation and verification [`e4736f8`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e4736f8f1288c10b4b9d93a3f072d083bdd95ec2)
- chore: track Serena project config and memories [`ece8980`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/ece898086db22fbc602e4d5086312bcf4bd31994)
- docs: add v0.3.0 release notes to README version history and CHANGELOG [`b8a50a9`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/b8a50a99ba9e09755a0f80a086992489db7c907a)
- Release 0.3.0 [`8c1d18c`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/8c1d18c1ff62a7396b3d96156f502ea7dc4e32be)

## [v0.2.0](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/compare/v0.1.2...v0.2.0) - 2026-11-16

### Merged

- style: apply prettier formatting [`#19`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/19)
- feat: add Entity History resource for ad entity change history [`#17`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/17)
- feat: add User Account resource with 14 operations [`#16`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/16)

### Commits

- docs: Update README and CHANGELOG prior to next release [`9fc2d5c`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/9fc2d5c918d3dc74bc9c6ea2820d3c5ea8672464)
- docs: document User Account resource in README [`632eba8`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/632eba884b2b1c27e4b6cfd6adc432dd2d93e0d5)
- Release 0.2.0 [`e00d523`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e00d523adf4082aa7145bf7282a3ae65bcf818f0)

## [v0.1.2](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/compare/v0.1.1...v0.1.2) - 2026-10-26

### Merged

- feat: add Pinterest media resource with video upload support [`#12`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/12)
- fix: use fully qualified node codex identifier [`#11`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/11)
- fix: replace with dark brand assets to enhance visibility in npmjs page [`#10`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/pull/10)

### Commits

- feat: add product tag operations to pin resource [`d51f9ce`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/d51f9ce22d6b2ff8f253dfb474a1530ebca38429)
- Configure Pinterest release workflow [`c4bb751`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/c4bb751e22ecad48a488be994a984aec8be77197)
- Relax Remove Product Tags validation per OpenAPI [`9930d21`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/9930d219e3a9ab8453f5a874f4f84b02129d9aa6)
- chore: replace brand assets of n8n [`81c4df3`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/81c4df3674aebb77168e63f89a19d8162202d01c)
- docs: add v0.1.2 version history [`f7faecc`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/f7faecc72347f917fee5e3238ec481df45fff91b)
- Release 0.1.2 [`5e3d92c`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/5e3d92c2404cbb202942cc7a49dfeb2631ea0e37)

## [v0.1.1](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/compare/v0.1.0...v0.1.1) - 2026-10-18

### Commits

- feat: add Create Board Section request builder [`b9aeb01`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/b9aeb0134b51d889bbe1dfddbfa06eb0004a3c91)
- fix: resolve community package scanner ESLint violations [`033d602`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/033d602f1ead8bb5d601848d5e6ac5b5b3b714b8)
- feat: add List Pins on Board Section request builder with pagination [`628d4e0`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/628d4e023c02e7804607415211aeae394a392892)
- feat: add List Board Sections request builder [`7d752b9`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/7d752b97cc9eaa77594e3f1ed76b6cf6a368c3da)
- ci: make publish workflow release-ready with fail-closed guards [`3bd5155`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/3bd51551a6cbdc30e1d533a8b67ff65f03f9237d)
- feat: add Update Board Section request builder [`e56e767`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e56e767d0f30eef7f2eb8c53adc5cbd16f2e636a)
- feat: add Delete Board Section request builder [`4486fc0`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/4486fc08400ada1d978045f9681cf12fcd247e57)
- docs: update README for 0.1.1 board section release [`2a3859b`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/2a3859bfee9e2d46d3d807ffe14acf0918c4cae1)
- ci: fix duplicate-publication check under errexit [`3baa7ea`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/3baa7ea83f4fbe0b18d90b55372fe81e5872c5c3)
- chore: Bump to version v0.1.1 [`f97fd60`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/f97fd608e2bee0831641cc419578c0a29146a9fe)

## v0.1.0 - 2026-10-17

### Commits

- chore: Cleanup [`6848315`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/684831520b1c4022ff474c7510a25ba40fe4d158)
- Initial commit [`1d92672`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/1d9267278295754f8fbe84c6332dc202f0f7c70c)
- refactor: simplify Pinterest node with direct request builders [`b9cf1c4`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/b9cf1c4cd2b7e137ddf5b13e36071888c8329871)
- docs: Update README [`e23180c`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e23180cd2663ce09b71ebf41104fef6f2369880b)
- feat: add Pin analytics and Board create with pagination and error mapping [`a8af912`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/a8af912135970783bba6222b53c6c03e18c481f7)
- feat: implement Pinterest Board List Pins operation [`1885d8c`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/1885d8cb5efdba235ad5bec61548651f38fadffd)
- feat: implement Pinterest Pin List operation with cursor pagination [`ded67f4`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/ded67f4846797dafb7afd4d9b177e5108e3e6d05)
- feat: add Pinterest credential test and finalize release metadata [`25b0375`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/25b03752f4678fc7a398337bd78668710ab5b267)
- ci: migrate workflows to pnpm and add test gate [`2b0ec1e`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/2b0ec1e49c2b2016adaeba6f14fc928b41274706)
- feat: implement Pinterest Pin Update operation [`e8a0a3f`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e8a0a3f3e0b518c7ad18d4864b2171bbfc220b9b)
- feat: implement Pinterest Pin Get Multiple analytics operation [`f836ad6`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/f836ad6bd758710a52c610b4cc3dd0186f39ffd3)
- fix: preserve Pinterest API error semantics [`292c3b2`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/292c3b2b6bf7ee67465b344cce121e663aecf790)
- feat: implement Pinterest Board List operation with cursor pagination [`e184c1b`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e184c1bc489ba65040a8512d60949801e134e486)
- docs: Update README [`3e2508f`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/3e2508f61b18725d8b6e168817264cb92de333f1)
- refactor: make Pinterest authentication OAuth2-only [`5cb6bd3`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/5cb6bd31b8cbb15ebbaa64693d1ed620ebb255a2)
- feat: implement Pinterest Pin Save operation [`f6e9e86`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/f6e9e867208ffcb847189cbc6695e59050e9b3c3)
- fix: align Pinterest pin descriptions with API schema [`2a452a7`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/2a452a7ae1a0a8a9a58e432e449e249a0249f53b)
- feat: add Pinterest board update operation [`9d1fb87`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/9d1fb87382a3240d7130ddb1f2e360e937b8b0ec)
- feat: implement Pinterest Board Get operation [`e505f94`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/e505f948c3a441ba85f83e7d21b3525e781453f1)
- refactor: add request and description barrels [`cc96c5a`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/cc96c5aa2a356c30a7266ea5fdf5393505fbde0b)
- feat: implement Pinterest Board Delete operation [`00f9480`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/00f9480636a46d30fa9ad7ad7cd7ddcadcc00fcd)
- feat: implement Pinterest Pin Get operation [`f30c8b3`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/f30c8b3abc776f3440cdab5d1ee5847d97f9039b)
- feat: implement Pinterest Pin Delete operation [`7c9774b`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/7c9774b59b19af72e852f1a5ddd635d04f366d0a)
- chore: finalize release configuration [`358d6cf`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/358d6cfd1d436dbc9b10cc890592e4056b54c9ad)
- docs: fix LICENSE path in README.md [`c548fa3`](https://github.com/sinehypernova-0718/n8n-nodes-pinterest/commit/c548fa337ae79629203b39fcb9162aa7ff9c99be)
