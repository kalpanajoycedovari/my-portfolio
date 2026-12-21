# Portfolio links and file references

Source revision `da679cd797a50af0928eb7b7c3ba07cdfb6ea753`. See [Portfolio content](content.md) for page text, project descriptions and blog posts.

[Portfolio](#portfolio) · [Projects](#projects) · [Original file references](#original-file-references) · [Development](#development) · [Dependency URLs](#dependency-urls)

## Portfolio

| Use | Destination |
| --- | --- |
| Live site, Open Graph URL, metadata base, README and résumé | <https://my-portfolio-taupe-kappa-13.vercel.app> |
| GitHub profile in the hero, footer, About, Contact, README, résumé and case study credits | <https://github.com/kalpanajoycedovari> |
| LinkedIn in the footer, About and Contact | <https://linkedin.com/in/kalpanajoycedovari> |
| LinkedIn hyperlink in the résumé | <http://www.linkedin.com/in/kalpanajoycedovari> |
| Résumé email link and address copied on About and Contact | <mailto:dovarikalpanajoyce@gmail.com> |
| Google Fonts stylesheet for Inter and Playfair Display | <https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap> |

## Projects

The project cards and detail pages use `app/projects/data.ts`. The home page also links directly to the Agent Governance Layer demo. The detail template embeds eligible demos as live previews.

| Use | Destination |
| --- | --- |
| Agent Governance Layer · source repository | <https://github.com/kalpanajoycedovari/ai-governance-gateway> |
| Agent Governance Layer · Azure Container Apps demo and home page Live Demo button | <https://governance-backend.victoriousdesert-a185ae98.swedencentral.azurecontainerapps.io/> |
| FinSentiment MLOps Pipeline · source repository | <https://github.com/kalpanajoycedovari/finsentiment-mlops> |
| FinSentiment MLOps Pipeline · Azure inference API documentation and preview | <https://finsentiment-api.calmmoss-828614b8.uksouth.azurecontainerapps.io/docs> |
| Mi Armoire · source repository | <https://github.com/kalpanajoycedovari/miarmoire> |
| Mi Armoire · Streamlit styling demo | <https://miarmoire.streamlit.app/> |
| TikTok Retention Dashboard · source repository | <https://github.com/kalpanajoycedovari/tiktok-retention-dashboard> |
| TikTok Retention Dashboard · Streamlit retention dashboard | <https://tiktok-retention-dashboard.streamlit.app/> |
| TikTok A/B Testing Suite · source repository | <https://github.com/kalpanajoycedovari/tiktok-ab-testing-analysis> |
| TikTok A/B Testing Suite · Streamlit experimentation dashboard | <https://tiktok-ab-testing-analysis.streamlit.app/> |
| ScamCheck Agent · source repository | <https://github.com/kalpanajoycedovari/cf_ai_scamcheck_agent> |
| ScamCheck Agent · Cloudflare Workers demo | <https://cf-ai-scamcheck-agent.dovarikalpanajoyce.workers.dev/> |
| NexusEdu · collaborator Ramya Sri Muthuluri | <https://ramya-portfolio-ten.vercel.app/> |

NexusEdu has a collaborator link only. The site describes it as self-hosted.

### Backup project list

These additional URLs appear in `app/projects/data.ts.backup`.

| Use | Destination |
| --- | --- |
| UK Job Market Data Pipeline · source repository | <https://github.com/kalpanajoycedovari/uk-job-market-pipeline> |
| UK Job Market Dashboard · source repository | <https://github.com/kalpanajoycedovari/uk-job-market-dashboard> |
| UK Job Market Dashboard · Tableau Public dashboard | <https://public.tableau.com/app/profile/kalpana.joyce.dovari/viz/UKJobMarketDashboard/UKJobMarketDashboard?publish=yes> |
| Commit Roaster · source repository | <https://github.com/kalpanajoycedovari/commit-roaster> |
| Commit Roaster · Streamlit demo | <https://commit-roaster.streamlit.app/> |

### Earlier portfolio

These links accompany the earlier project descriptions preserved from `9e05487`. Komiso has no external destination in that revision.

| Use | Destination |
| --- | --- |
| JoBo (Journalising Book) · source repository | <https://github.com/kalpanajoycedovari/JoBo-OCR-digital-journal> |
| Solite's Corner · source repository | <https://github.com/kalpanajoycedovari/My-Website> |
| Solite's Corner · GitHub Pages demo | <https://kalpanajoycedovari.github.io/My-Website/> |
| Speech Recognition Pipeline · source repository | <https://github.com/kalpanajoycedovari/Speech-Recognition-Mini-Pipeline> |
| AI Resume Analyzer · source repository | <https://github.com/kalpanajoycedovari/AI-resume-screener> |
| AI Resume Analyzer · Render demo | <https://ai-resume-screener-x5c1.onrender.com/> |
| ScamScan · source repository | <https://github.com/kalpanajoycedovari/scamscan> |
| Zig Playground · source repository | <https://github.com/kalpanajoycedovari/zig-playground> |
| SOLÈNE · source repository | <https://github.com/kalpanajoycedovari/solene-fashion> |
| SOLÈNE · GitHub Pages demo | <https://kalpanajoycedovari.github.io/solene-fashion/> |

## Original file references

The four download paths in `app/components/CaseStudies.tsx` differ from the filenames under `public/case-studies/`. The archive keeps the original filenames.

| Use | Original path | Archived file |
| --- | --- | --- |
| Duolingo Reimagined | `/case-studies/duolingo-case-study.docx` | [case-studies/duolingo_casestudy.docx](assets/case-studies/duolingo_casestudy.docx) |
| Duolingo Reimagined | `/case-studies/duolingo-case-study.pptx` | [case-studies/duolingo_slides.pptx](assets/case-studies/duolingo_slides.pptx) |
| Pinterest Reclaimed | `/case-studies/pinterest-case-study.docx` | [case-studies/pinterest_reclaimed_casestudy.docx](assets/case-studies/pinterest_reclaimed_casestudy.docx) |
| Pinterest Reclaimed | `/case-studies/pinterest-case-study.pptx` | [case-studies/pinterest_reclaimed_soft.pptx](assets/case-studies/pinterest_reclaimed_soft.pptx) |
| About and Contact | `/resume.pdf` | [Résumé](assets/resume.pdf) |
| App icon | `app/favicon.ico` | [Favicon](assets/favicon.ico) |
| Portrait | `/profile.jpg` | [Profile](assets/profile.jpg) |
| JoBo | `/jobo-cover.jpg` | [Cover](assets/jobo-cover.jpg) |
| Open Graph and Twitter | `/og-image.jpg` | Missing from Git and the checkout. The live path returned HTTP 404. |

### Project covers

Files in `assets/previous/` came from earlier versions of `public/projects/`. The revision column identifies each source. The two JoBo images have different contents.

| Project | Original path | Archive | Revision |
| --- | --- | --- | --- |
| FinSentiment MLOps Pipeline | `/projects/finsentiment-cover.jpg` | Missing from Git | — |
| Mi Armoire | `/projects/miarmoire-cover.jpg` | Missing from Git | — |
| TikTok Retention Dashboard | `/projects/tiktok-retention-cover.jpg` | Missing from Git | — |
| TikTok A/B Testing Suite | `/projects/tiktok-ab-cover.jpg` | [Cover](assets/previous/projects/tiktok-ab-cover.jpg) | `ce8ddc8` |
| ScamCheck Agent | `/projects/scamcheck-cover.jpg` | Missing from Git | — |
| NexusEdu | `/projects/nexusedu-cover.jpg` | Missing from Git | — |
| UK Job Market Data Pipeline | `/projects/pipeline-cover.jpg` | Missing from Git | — |
| UK Job Market Dashboard | `/projects/tableau-cover.jpg` | [Cover](assets/projects/tableau-cover.jpg) | `da679cd` |
| Commit Roaster | `/projects/roaster-cover.jpg` | [Cover](assets/previous/projects/roaster-cover.jpg) | `b926c2c` |
| JoBo (Journalising Book) | `/projects/jobo-cover.jpg` | [Cover](assets/previous/projects/jobo-cover.jpg) | `b926c2c` |
| Solite's Corner | `/projects/solite-cover.jpg` | [Cover](assets/projects/solite-cover.jpg) | `da679cd` |
| Speech Recognition Pipeline | `/projects/speech-cover.jpg` | [Cover](assets/projects/speech-cover.jpg) | `da679cd` |
| AI Resume Analyzer | `/projects/resume-cover.jpg` | [Cover](assets/projects/resume-cover.jpg) | `da679cd` |
| ScamScan | `/projects/scamscan-cover.jpg` | [Cover](assets/projects/scamscan-cover.jpg) | `da679cd` |
| Zig Playground | `/projects/zig-cover.jpg` | [Cover](assets/previous/projects/zig-cover.jpg) | `b926c2c` |
| Komiso | `/projects/komiso-cover.jpg` | [Cover](assets/previous/projects/komiso-cover.jpg) | `ecf3b93` |
| SOLÈNE | `/projects/solene-cover.jpg` | [Cover](assets/projects/solene-cover.jpg) | `da679cd` |

## Development

| Use | Destination |
| --- | --- |
| Repository clone command in README | <https://github.com/kalpanajoycedovari/my-portfolio.git> |
| Local development address in README | <http://localhost:3000> |
| Ignore rule documentation in .gitignore | <https://help.github.com/articles/ignoring-files/> |
| Generated TypeScript guidance in next-env.d.ts | <https://nextjs.org/docs/app/api-reference/config/typescript> |
| SVG namespace in the global CSS texture and the five stock public SVG files | <http://www.w3.org/2000/svg> |

## Dependency URLs

The lockfile contains 429 unique package downloads and 32 unique funding destinations. These tables group repeated URLs by package.

<details>
<summary>Funding and sponsorship (32)</summary>

| Package and version | URL |
| --- | --- |
| `@eslint/js@9.39.4`, `eslint@9.39.4` | <https://eslint.org/donate> |
| `queue-microtask@1.2.3`, `run-parallel@1.2.0` | <https://feross.org/support> |
| `ansi-styles@4.3.0` | <https://github.com/chalk/ansi-styles?sponsor=1> |
| `chalk@4.1.2` | <https://github.com/chalk/chalk?sponsor=1> |
| `get-tsconfig@4.13.6` | <https://github.com/privatenumber/get-tsconfig?sponsor=1> |
| `resolve-pkg-maps@1.0.0` | <https://github.com/privatenumber/resolve-pkg-maps?sponsor=1> |
| `tinyglobby@0.2.15` | <https://github.com/sponsors/SuperchupuDev> |
| `browserslist@4.28.1`, `caniuse-lite@1.0.30001780`, `nanoid@3.3.11`, `postcss@8.4.31`, `postcss@8.5.8`, `update-browserslist-db@1.2.3` | <https://github.com/sponsors/ai> |
| `zod@4.3.6` | <https://github.com/sponsors/colinhacks> |
| `ajv@6.14.0` | <https://github.com/sponsors/epoberezkin> |
| `queue-microtask@1.2.3`, `run-parallel@1.2.0` | <https://github.com/sponsors/feross> |
| `data-view-byte-length@1.0.2` | <https://github.com/sponsors/inspect-js> |
| `minimatch@10.2.4` | <https://github.com/sponsors/isaacs> |
| `picomatch@2.3.1`, `picomatch@4.0.3` | <https://github.com/sponsors/jonschlinkert> |
| `array-buffer-byte-length@1.0.2`, `array-includes@3.1.9`, `array.prototype.findlast@1.2.5`, `array.prototype.findlastindex@1.2.6`, `array.prototype.flat@1.3.3`, `array.prototype.flatmap@1.3.3`, `arraybuffer.prototype.slice@1.0.4`, `available-typed-arrays@1.0.7`, `call-bind@1.0.8`, `call-bound@1.0.4`, `data-view-buffer@1.0.2`, `data-view-byte-offset@1.0.1`, `define-data-property@1.1.4`, `define-properties@1.2.1`, `es-abstract@1.24.1`, `es-to-primitive@1.3.0`, `for-each@0.3.5`, `function-bind@1.1.2`, `function.prototype.name@1.1.8`, `functions-have-names@1.2.3`, `get-intrinsic@1.3.0`, `get-symbol-description@1.1.0`, `globalthis@1.0.4`, `gopd@1.2.0`, `has-bigints@1.1.0`, `has-property-descriptors@1.0.2`, `has-proto@1.2.0`, `has-symbols@1.1.0`, `has-tostringtag@1.0.2`, `is-array-buffer@3.0.5`, `is-async-function@2.1.1`, `is-bigint@1.1.0`, `is-boolean-object@1.2.2`, `is-callable@1.2.7`, `is-core-module@2.16.1`, `is-data-view@1.0.2`, `is-date-object@1.1.0`, `is-finalizationregistry@1.1.1`, `is-generator-function@1.1.2`, `is-map@2.0.3`, `is-negative-zero@2.0.3`, `is-number-object@1.1.1`, `is-regex@1.2.1`, `is-set@2.0.3`, `is-shared-array-buffer@1.0.4`, `is-string@1.1.1`, `is-symbol@1.1.1`, `is-typed-array@1.1.15`, `is-weakmap@2.0.2`, `is-weakref@1.1.1`, `is-weakset@2.0.4`, `minimist@1.2.8`, `node-exports-info@1.6.0`, `object-inspect@1.13.4`, `object.assign@4.1.7`, `object.fromentries@2.0.8`, `object.values@1.2.1`, `own-keys@1.0.1`, `reflect.getprototypeof@1.0.10`, `regexp.prototype.flags@1.5.4`, `resolve@1.22.11`, `resolve@2.0.0-next.6`, `safe-array-concat@1.1.3`, `safe-push-apply@1.0.0`, `safe-regex-test@1.1.0`, `side-channel-list@1.0.0`, `side-channel-map@1.0.1`, `side-channel-weakmap@1.0.2`, `side-channel@1.1.0`, `string.prototype.matchall@4.0.12`, `string.prototype.trim@1.2.10`, `string.prototype.trimend@1.0.9`, `string.prototype.trimstart@1.0.8`, `supports-preserve-symlinks-flag@1.0.0`, `typed-array-byte-length@1.0.3`, `typed-array-byte-offset@1.0.4`, `typed-array-length@1.0.7`, `unbox-primitive@1.1.0`, `which-boxed-primitive@1.1.1`, `which-builtin-type@1.2.1`, `which-collection@1.0.2`, `which-typed-array@1.1.20` | <https://github.com/sponsors/ljharb> |
| `@humanwhocodes/module-importer@1.0.1`, `@humanwhocodes/retry@0.4.3` | <https://github.com/sponsors/nzakas> |
| `@alloc/quick-lru@5.2.0`, `escape-string-regexp@4.0.0`, `find-up@5.0.0`, `globals@14.0.0`, `globals@16.4.0`, `import-fresh@3.3.1`, `locate-path@6.0.0`, `p-limit@3.1.0`, `p-locate@5.0.0`, `strip-json-comments@3.1.1`, `yocto-queue@0.1.0` | <https://github.com/sponsors/sindresorhus> |
| `@babel/core@7.29.0` | <https://opencollective.com/babel> |
| `browserslist@4.28.1`, `caniuse-lite@1.0.30001780`, `update-browserslist-db@1.2.3` | <https://opencollective.com/browserslist> |
| `@eslint-community/eslint-utils@4.9.1`, `@eslint/eslintrc@3.3.5`, `eslint-scope@8.4.0`, `eslint-visitor-keys@3.4.3`, `eslint-visitor-keys@4.2.1`, `eslint-visitor-keys@5.0.1`, `espree@10.4.0` | <https://opencollective.com/eslint> |
| `eslint-import-resolver-typescript@3.10.1` | <https://opencollective.com/eslint-import-resolver-typescript> |
| `@img/sharp-darwin-arm64@0.34.5`, `@img/sharp-darwin-x64@0.34.5`, `@img/sharp-libvips-darwin-arm64@1.2.4`, `@img/sharp-libvips-darwin-x64@1.2.4`, `@img/sharp-libvips-linux-arm64@1.2.4`, `@img/sharp-libvips-linux-arm@1.2.4`, `@img/sharp-libvips-linux-ppc64@1.2.4`, `@img/sharp-libvips-linux-riscv64@1.2.4`, `@img/sharp-libvips-linux-s390x@1.2.4`, `@img/sharp-libvips-linux-x64@1.2.4`, `@img/sharp-libvips-linuxmusl-arm64@1.2.4`, `@img/sharp-libvips-linuxmusl-x64@1.2.4`, `@img/sharp-linux-arm64@0.34.5`, `@img/sharp-linux-arm@0.34.5`, `@img/sharp-linux-ppc64@0.34.5`, `@img/sharp-linux-riscv64@0.34.5`, `@img/sharp-linux-s390x@0.34.5`, `@img/sharp-linux-x64@0.34.5`, `@img/sharp-linuxmusl-arm64@0.34.5`, `@img/sharp-linuxmusl-x64@0.34.5`, `@img/sharp-wasm32@0.34.5`, `@img/sharp-win32-arm64@0.34.5`, `@img/sharp-win32-ia32@0.34.5`, `@img/sharp-win32-x64@0.34.5`, `sharp@0.34.5` | <https://opencollective.com/libvips> |
| `napi-postinstall@0.3.4` | <https://opencollective.com/napi-postinstall> |
| `lightningcss-android-arm64@1.31.1`, `lightningcss-darwin-arm64@1.31.1`, `lightningcss-darwin-x64@1.31.1`, `lightningcss-freebsd-x64@1.31.1`, `lightningcss-linux-arm-gnueabihf@1.31.1`, `lightningcss-linux-arm64-gnu@1.31.1`, `lightningcss-linux-arm64-musl@1.31.1`, `lightningcss-linux-x64-gnu@1.31.1`, `lightningcss-linux-x64-musl@1.31.1`, `lightningcss-win32-arm64-msvc@1.31.1`, `lightningcss-win32-x64-msvc@1.31.1`, `lightningcss@1.31.1` | <https://opencollective.com/parcel> |
| `postcss@8.4.31`, `postcss@8.5.8` | <https://opencollective.com/postcss/> |
| `@typescript-eslint/eslint-plugin@8.57.1`, `@typescript-eslint/parser@8.57.1`, `@typescript-eslint/project-service@8.57.1`, `@typescript-eslint/scope-manager@8.57.1`, `@typescript-eslint/tsconfig-utils@8.57.1`, `@typescript-eslint/type-utils@8.57.1`, `@typescript-eslint/types@8.57.1`, `@typescript-eslint/typescript-estree@8.57.1`, `@typescript-eslint/utils@8.57.1`, `@typescript-eslint/visitor-keys@8.57.1`, `typescript-eslint@8.57.1` | <https://opencollective.com/typescript-eslint> |
| `unrs-resolver@1.11.1` | <https://opencollective.com/unrs-resolver> |
| `tapable@2.3.0` | <https://opencollective.com/webpack> |
| `browserslist@4.28.1`, `update-browserslist-db@1.2.3` | <https://tidelift.com/funding/github/npm/browserslist> |
| `caniuse-lite@1.0.30001780` | <https://tidelift.com/funding/github/npm/caniuse-lite> |
| `postcss@8.4.31`, `postcss@8.5.8` | <https://tidelift.com/funding/github/npm/postcss> |
| `queue-microtask@1.2.3`, `run-parallel@1.2.0` | <https://www.patreon.com/feross> |

</details>

<details>
<summary>npm package downloads (429)</summary>

| Package and version | URL |
| --- | --- |
| `@alloc/quick-lru@5.2.0` | <https://registry.npmjs.org/@alloc/quick-lru/-/quick-lru-5.2.0.tgz> |
| `@babel/code-frame@7.29.0` | <https://registry.npmjs.org/@babel/code-frame/-/code-frame-7.29.0.tgz> |
| `@babel/compat-data@7.29.0` | <https://registry.npmjs.org/@babel/compat-data/-/compat-data-7.29.0.tgz> |
| `@babel/core@7.29.0` | <https://registry.npmjs.org/@babel/core/-/core-7.29.0.tgz> |
| `@babel/generator@7.29.1` | <https://registry.npmjs.org/@babel/generator/-/generator-7.29.1.tgz> |
| `@babel/helper-compilation-targets@7.28.6` | <https://registry.npmjs.org/@babel/helper-compilation-targets/-/helper-compilation-targets-7.28.6.tgz> |
| `@babel/helper-globals@7.28.0` | <https://registry.npmjs.org/@babel/helper-globals/-/helper-globals-7.28.0.tgz> |
| `@babel/helper-module-imports@7.28.6` | <https://registry.npmjs.org/@babel/helper-module-imports/-/helper-module-imports-7.28.6.tgz> |
| `@babel/helper-module-transforms@7.28.6` | <https://registry.npmjs.org/@babel/helper-module-transforms/-/helper-module-transforms-7.28.6.tgz> |
| `@babel/helper-string-parser@7.27.1` | <https://registry.npmjs.org/@babel/helper-string-parser/-/helper-string-parser-7.27.1.tgz> |
| `@babel/helper-validator-identifier@7.28.5` | <https://registry.npmjs.org/@babel/helper-validator-identifier/-/helper-validator-identifier-7.28.5.tgz> |
| `@babel/helper-validator-option@7.27.1` | <https://registry.npmjs.org/@babel/helper-validator-option/-/helper-validator-option-7.27.1.tgz> |
| `@babel/helpers@7.29.2` | <https://registry.npmjs.org/@babel/helpers/-/helpers-7.29.2.tgz> |
| `@babel/parser@7.29.2` | <https://registry.npmjs.org/@babel/parser/-/parser-7.29.2.tgz> |
| `@babel/template@7.28.6` | <https://registry.npmjs.org/@babel/template/-/template-7.28.6.tgz> |
| `@babel/traverse@7.29.0` | <https://registry.npmjs.org/@babel/traverse/-/traverse-7.29.0.tgz> |
| `@babel/types@7.29.0` | <https://registry.npmjs.org/@babel/types/-/types-7.29.0.tgz> |
| `@emnapi/core@1.9.0` | <https://registry.npmjs.org/@emnapi/core/-/core-1.9.0.tgz> |
| `@emnapi/runtime@1.9.0` | <https://registry.npmjs.org/@emnapi/runtime/-/runtime-1.9.0.tgz> |
| `@emnapi/wasi-threads@1.2.0` | <https://registry.npmjs.org/@emnapi/wasi-threads/-/wasi-threads-1.2.0.tgz> |
| `@eslint-community/eslint-utils@4.9.1` | <https://registry.npmjs.org/@eslint-community/eslint-utils/-/eslint-utils-4.9.1.tgz> |
| `@eslint-community/regexpp@4.12.2` | <https://registry.npmjs.org/@eslint-community/regexpp/-/regexpp-4.12.2.tgz> |
| `@eslint/config-array@0.21.2` | <https://registry.npmjs.org/@eslint/config-array/-/config-array-0.21.2.tgz> |
| `@eslint/config-helpers@0.4.2` | <https://registry.npmjs.org/@eslint/config-helpers/-/config-helpers-0.4.2.tgz> |
| `@eslint/core@0.17.0` | <https://registry.npmjs.org/@eslint/core/-/core-0.17.0.tgz> |
| `@eslint/eslintrc@3.3.5` | <https://registry.npmjs.org/@eslint/eslintrc/-/eslintrc-3.3.5.tgz> |
| `@eslint/js@9.39.4` | <https://registry.npmjs.org/@eslint/js/-/js-9.39.4.tgz> |
| `@eslint/object-schema@2.1.7` | <https://registry.npmjs.org/@eslint/object-schema/-/object-schema-2.1.7.tgz> |
| `@eslint/plugin-kit@0.4.1` | <https://registry.npmjs.org/@eslint/plugin-kit/-/plugin-kit-0.4.1.tgz> |
| `@humanfs/core@0.19.1` | <https://registry.npmjs.org/@humanfs/core/-/core-0.19.1.tgz> |
| `@humanfs/node@0.16.7` | <https://registry.npmjs.org/@humanfs/node/-/node-0.16.7.tgz> |
| `@humanwhocodes/module-importer@1.0.1` | <https://registry.npmjs.org/@humanwhocodes/module-importer/-/module-importer-1.0.1.tgz> |
| `@humanwhocodes/retry@0.4.3` | <https://registry.npmjs.org/@humanwhocodes/retry/-/retry-0.4.3.tgz> |
| `@img/colour@1.1.0` | <https://registry.npmjs.org/@img/colour/-/colour-1.1.0.tgz> |
| `@img/sharp-darwin-arm64@0.34.5` | <https://registry.npmjs.org/@img/sharp-darwin-arm64/-/sharp-darwin-arm64-0.34.5.tgz> |
| `@img/sharp-darwin-x64@0.34.5` | <https://registry.npmjs.org/@img/sharp-darwin-x64/-/sharp-darwin-x64-0.34.5.tgz> |
| `@img/sharp-libvips-darwin-arm64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-darwin-arm64/-/sharp-libvips-darwin-arm64-1.2.4.tgz> |
| `@img/sharp-libvips-darwin-x64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-darwin-x64/-/sharp-libvips-darwin-x64-1.2.4.tgz> |
| `@img/sharp-libvips-linux-arm@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-arm/-/sharp-libvips-linux-arm-1.2.4.tgz> |
| `@img/sharp-libvips-linux-arm64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-arm64/-/sharp-libvips-linux-arm64-1.2.4.tgz> |
| `@img/sharp-libvips-linux-ppc64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-ppc64/-/sharp-libvips-linux-ppc64-1.2.4.tgz> |
| `@img/sharp-libvips-linux-riscv64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-riscv64/-/sharp-libvips-linux-riscv64-1.2.4.tgz> |
| `@img/sharp-libvips-linux-s390x@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-s390x/-/sharp-libvips-linux-s390x-1.2.4.tgz> |
| `@img/sharp-libvips-linux-x64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linux-x64/-/sharp-libvips-linux-x64-1.2.4.tgz> |
| `@img/sharp-libvips-linuxmusl-arm64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-arm64/-/sharp-libvips-linuxmusl-arm64-1.2.4.tgz> |
| `@img/sharp-libvips-linuxmusl-x64@1.2.4` | <https://registry.npmjs.org/@img/sharp-libvips-linuxmusl-x64/-/sharp-libvips-linuxmusl-x64-1.2.4.tgz> |
| `@img/sharp-linux-arm@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-arm/-/sharp-linux-arm-0.34.5.tgz> |
| `@img/sharp-linux-arm64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-arm64/-/sharp-linux-arm64-0.34.5.tgz> |
| `@img/sharp-linux-ppc64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-ppc64/-/sharp-linux-ppc64-0.34.5.tgz> |
| `@img/sharp-linux-riscv64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-riscv64/-/sharp-linux-riscv64-0.34.5.tgz> |
| `@img/sharp-linux-s390x@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-s390x/-/sharp-linux-s390x-0.34.5.tgz> |
| `@img/sharp-linux-x64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linux-x64/-/sharp-linux-x64-0.34.5.tgz> |
| `@img/sharp-linuxmusl-arm64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linuxmusl-arm64/-/sharp-linuxmusl-arm64-0.34.5.tgz> |
| `@img/sharp-linuxmusl-x64@0.34.5` | <https://registry.npmjs.org/@img/sharp-linuxmusl-x64/-/sharp-linuxmusl-x64-0.34.5.tgz> |
| `@img/sharp-wasm32@0.34.5` | <https://registry.npmjs.org/@img/sharp-wasm32/-/sharp-wasm32-0.34.5.tgz> |
| `@img/sharp-win32-arm64@0.34.5` | <https://registry.npmjs.org/@img/sharp-win32-arm64/-/sharp-win32-arm64-0.34.5.tgz> |
| `@img/sharp-win32-ia32@0.34.5` | <https://registry.npmjs.org/@img/sharp-win32-ia32/-/sharp-win32-ia32-0.34.5.tgz> |
| `@img/sharp-win32-x64@0.34.5` | <https://registry.npmjs.org/@img/sharp-win32-x64/-/sharp-win32-x64-0.34.5.tgz> |
| `@jridgewell/gen-mapping@0.3.13` | <https://registry.npmjs.org/@jridgewell/gen-mapping/-/gen-mapping-0.3.13.tgz> |
| `@jridgewell/remapping@2.3.5` | <https://registry.npmjs.org/@jridgewell/remapping/-/remapping-2.3.5.tgz> |
| `@jridgewell/resolve-uri@3.1.2` | <https://registry.npmjs.org/@jridgewell/resolve-uri/-/resolve-uri-3.1.2.tgz> |
| `@jridgewell/sourcemap-codec@1.5.5` | <https://registry.npmjs.org/@jridgewell/sourcemap-codec/-/sourcemap-codec-1.5.5.tgz> |
| `@jridgewell/trace-mapping@0.3.31` | <https://registry.npmjs.org/@jridgewell/trace-mapping/-/trace-mapping-0.3.31.tgz> |
| `@napi-rs/wasm-runtime@0.2.12` | <https://registry.npmjs.org/@napi-rs/wasm-runtime/-/wasm-runtime-0.2.12.tgz> |
| `@next/env@16.1.7` | <https://registry.npmjs.org/@next/env/-/env-16.1.7.tgz> |
| `@next/eslint-plugin-next@16.1.7` | <https://registry.npmjs.org/@next/eslint-plugin-next/-/eslint-plugin-next-16.1.7.tgz> |
| `@next/swc-darwin-arm64@16.1.7` | <https://registry.npmjs.org/@next/swc-darwin-arm64/-/swc-darwin-arm64-16.1.7.tgz> |
| `@next/swc-darwin-x64@16.1.7` | <https://registry.npmjs.org/@next/swc-darwin-x64/-/swc-darwin-x64-16.1.7.tgz> |
| `@next/swc-linux-arm64-gnu@16.1.7` | <https://registry.npmjs.org/@next/swc-linux-arm64-gnu/-/swc-linux-arm64-gnu-16.1.7.tgz> |
| `@next/swc-linux-arm64-musl@16.1.7` | <https://registry.npmjs.org/@next/swc-linux-arm64-musl/-/swc-linux-arm64-musl-16.1.7.tgz> |
| `@next/swc-linux-x64-gnu@16.1.7` | <https://registry.npmjs.org/@next/swc-linux-x64-gnu/-/swc-linux-x64-gnu-16.1.7.tgz> |
| `@next/swc-linux-x64-musl@16.1.7` | <https://registry.npmjs.org/@next/swc-linux-x64-musl/-/swc-linux-x64-musl-16.1.7.tgz> |
| `@next/swc-win32-arm64-msvc@16.1.7` | <https://registry.npmjs.org/@next/swc-win32-arm64-msvc/-/swc-win32-arm64-msvc-16.1.7.tgz> |
| `@next/swc-win32-x64-msvc@16.1.7` | <https://registry.npmjs.org/@next/swc-win32-x64-msvc/-/swc-win32-x64-msvc-16.1.7.tgz> |
| `@nodelib/fs.scandir@2.1.5` | <https://registry.npmjs.org/@nodelib/fs.scandir/-/fs.scandir-2.1.5.tgz> |
| `@nodelib/fs.stat@2.0.5` | <https://registry.npmjs.org/@nodelib/fs.stat/-/fs.stat-2.0.5.tgz> |
| `@nodelib/fs.walk@1.2.8` | <https://registry.npmjs.org/@nodelib/fs.walk/-/fs.walk-1.2.8.tgz> |
| `@nolyfill/is-core-module@1.0.39` | <https://registry.npmjs.org/@nolyfill/is-core-module/-/is-core-module-1.0.39.tgz> |
| `@rtsao/scc@1.1.0` | <https://registry.npmjs.org/@rtsao/scc/-/scc-1.1.0.tgz> |
| `@swc/helpers@0.5.15` | <https://registry.npmjs.org/@swc/helpers/-/helpers-0.5.15.tgz> |
| `@tailwindcss/node@4.2.1` | <https://registry.npmjs.org/@tailwindcss/node/-/node-4.2.1.tgz> |
| `@tailwindcss/oxide-android-arm64@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-android-arm64/-/oxide-android-arm64-4.2.1.tgz> |
| `@tailwindcss/oxide-darwin-arm64@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-darwin-arm64/-/oxide-darwin-arm64-4.2.1.tgz> |
| `@tailwindcss/oxide-darwin-x64@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-darwin-x64/-/oxide-darwin-x64-4.2.1.tgz> |
| `@tailwindcss/oxide-freebsd-x64@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-freebsd-x64/-/oxide-freebsd-x64-4.2.1.tgz> |
| `@tailwindcss/oxide-linux-arm-gnueabihf@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-linux-arm-gnueabihf/-/oxide-linux-arm-gnueabihf-4.2.1.tgz> |
| `@tailwindcss/oxide-linux-arm64-gnu@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-linux-arm64-gnu/-/oxide-linux-arm64-gnu-4.2.1.tgz> |
| `@tailwindcss/oxide-linux-arm64-musl@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-linux-arm64-musl/-/oxide-linux-arm64-musl-4.2.1.tgz> |
| `@tailwindcss/oxide-linux-x64-gnu@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-linux-x64-gnu/-/oxide-linux-x64-gnu-4.2.1.tgz> |
| `@tailwindcss/oxide-linux-x64-musl@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-linux-x64-musl/-/oxide-linux-x64-musl-4.2.1.tgz> |
| `@tailwindcss/oxide-wasm32-wasi@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-wasm32-wasi/-/oxide-wasm32-wasi-4.2.1.tgz> |
| `@tailwindcss/oxide-win32-arm64-msvc@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-win32-arm64-msvc/-/oxide-win32-arm64-msvc-4.2.1.tgz> |
| `@tailwindcss/oxide-win32-x64-msvc@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide-win32-x64-msvc/-/oxide-win32-x64-msvc-4.2.1.tgz> |
| `@tailwindcss/oxide@4.2.1` | <https://registry.npmjs.org/@tailwindcss/oxide/-/oxide-4.2.1.tgz> |
| `@tailwindcss/postcss@4.2.1` | <https://registry.npmjs.org/@tailwindcss/postcss/-/postcss-4.2.1.tgz> |
| `@tybys/wasm-util@0.10.1` | <https://registry.npmjs.org/@tybys/wasm-util/-/wasm-util-0.10.1.tgz> |
| `@types/estree@1.0.8` | <https://registry.npmjs.org/@types/estree/-/estree-1.0.8.tgz> |
| `@types/json-schema@7.0.15` | <https://registry.npmjs.org/@types/json-schema/-/json-schema-7.0.15.tgz> |
| `@types/json5@0.0.29` | <https://registry.npmjs.org/@types/json5/-/json5-0.0.29.tgz> |
| `@types/node@20.19.37` | <https://registry.npmjs.org/@types/node/-/node-20.19.37.tgz> |
| `@types/react-dom@19.2.3` | <https://registry.npmjs.org/@types/react-dom/-/react-dom-19.2.3.tgz> |
| `@types/react@19.2.14` | <https://registry.npmjs.org/@types/react/-/react-19.2.14.tgz> |
| `@typescript-eslint/eslint-plugin@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/eslint-plugin/-/eslint-plugin-8.57.1.tgz> |
| `@typescript-eslint/parser@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/parser/-/parser-8.57.1.tgz> |
| `@typescript-eslint/project-service@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/project-service/-/project-service-8.57.1.tgz> |
| `@typescript-eslint/scope-manager@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/scope-manager/-/scope-manager-8.57.1.tgz> |
| `@typescript-eslint/tsconfig-utils@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/tsconfig-utils/-/tsconfig-utils-8.57.1.tgz> |
| `@typescript-eslint/type-utils@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/type-utils/-/type-utils-8.57.1.tgz> |
| `@typescript-eslint/types@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/types/-/types-8.57.1.tgz> |
| `@typescript-eslint/typescript-estree@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/typescript-estree/-/typescript-estree-8.57.1.tgz> |
| `@typescript-eslint/utils@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/utils/-/utils-8.57.1.tgz> |
| `@typescript-eslint/visitor-keys@8.57.1` | <https://registry.npmjs.org/@typescript-eslint/visitor-keys/-/visitor-keys-8.57.1.tgz> |
| `@unrs/resolver-binding-android-arm-eabi@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-android-arm-eabi/-/resolver-binding-android-arm-eabi-1.11.1.tgz> |
| `@unrs/resolver-binding-android-arm64@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-android-arm64/-/resolver-binding-android-arm64-1.11.1.tgz> |
| `@unrs/resolver-binding-darwin-arm64@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-darwin-arm64/-/resolver-binding-darwin-arm64-1.11.1.tgz> |
| `@unrs/resolver-binding-darwin-x64@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-darwin-x64/-/resolver-binding-darwin-x64-1.11.1.tgz> |
| `@unrs/resolver-binding-freebsd-x64@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-freebsd-x64/-/resolver-binding-freebsd-x64-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-arm-gnueabihf@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-arm-gnueabihf/-/resolver-binding-linux-arm-gnueabihf-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-arm-musleabihf@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-arm-musleabihf/-/resolver-binding-linux-arm-musleabihf-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-arm64-gnu@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-arm64-gnu/-/resolver-binding-linux-arm64-gnu-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-arm64-musl@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-arm64-musl/-/resolver-binding-linux-arm64-musl-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-ppc64-gnu@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-ppc64-gnu/-/resolver-binding-linux-ppc64-gnu-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-riscv64-gnu@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-riscv64-gnu/-/resolver-binding-linux-riscv64-gnu-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-riscv64-musl@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-riscv64-musl/-/resolver-binding-linux-riscv64-musl-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-s390x-gnu@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-s390x-gnu/-/resolver-binding-linux-s390x-gnu-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-x64-gnu@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-x64-gnu/-/resolver-binding-linux-x64-gnu-1.11.1.tgz> |
| `@unrs/resolver-binding-linux-x64-musl@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-linux-x64-musl/-/resolver-binding-linux-x64-musl-1.11.1.tgz> |
| `@unrs/resolver-binding-wasm32-wasi@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-wasm32-wasi/-/resolver-binding-wasm32-wasi-1.11.1.tgz> |
| `@unrs/resolver-binding-win32-arm64-msvc@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-win32-arm64-msvc/-/resolver-binding-win32-arm64-msvc-1.11.1.tgz> |
| `@unrs/resolver-binding-win32-ia32-msvc@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-win32-ia32-msvc/-/resolver-binding-win32-ia32-msvc-1.11.1.tgz> |
| `@unrs/resolver-binding-win32-x64-msvc@1.11.1` | <https://registry.npmjs.org/@unrs/resolver-binding-win32-x64-msvc/-/resolver-binding-win32-x64-msvc-1.11.1.tgz> |
| `@vercel/analytics@2.0.1` | <https://registry.npmjs.org/@vercel/analytics/-/analytics-2.0.1.tgz> |
| `acorn-jsx@5.3.2` | <https://registry.npmjs.org/acorn-jsx/-/acorn-jsx-5.3.2.tgz> |
| `acorn@8.16.0` | <https://registry.npmjs.org/acorn/-/acorn-8.16.0.tgz> |
| `ajv@6.14.0` | <https://registry.npmjs.org/ajv/-/ajv-6.14.0.tgz> |
| `ansi-styles@4.3.0` | <https://registry.npmjs.org/ansi-styles/-/ansi-styles-4.3.0.tgz> |
| `argparse@2.0.1` | <https://registry.npmjs.org/argparse/-/argparse-2.0.1.tgz> |
| `aria-query@5.3.2` | <https://registry.npmjs.org/aria-query/-/aria-query-5.3.2.tgz> |
| `array-buffer-byte-length@1.0.2` | <https://registry.npmjs.org/array-buffer-byte-length/-/array-buffer-byte-length-1.0.2.tgz> |
| `array-includes@3.1.9` | <https://registry.npmjs.org/array-includes/-/array-includes-3.1.9.tgz> |
| `array.prototype.findlast@1.2.5` | <https://registry.npmjs.org/array.prototype.findlast/-/array.prototype.findlast-1.2.5.tgz> |
| `array.prototype.findlastindex@1.2.6` | <https://registry.npmjs.org/array.prototype.findlastindex/-/array.prototype.findlastindex-1.2.6.tgz> |
| `array.prototype.flat@1.3.3` | <https://registry.npmjs.org/array.prototype.flat/-/array.prototype.flat-1.3.3.tgz> |
| `array.prototype.flatmap@1.3.3` | <https://registry.npmjs.org/array.prototype.flatmap/-/array.prototype.flatmap-1.3.3.tgz> |
| `array.prototype.tosorted@1.1.4` | <https://registry.npmjs.org/array.prototype.tosorted/-/array.prototype.tosorted-1.1.4.tgz> |
| `arraybuffer.prototype.slice@1.0.4` | <https://registry.npmjs.org/arraybuffer.prototype.slice/-/arraybuffer.prototype.slice-1.0.4.tgz> |
| `ast-types-flow@0.0.8` | <https://registry.npmjs.org/ast-types-flow/-/ast-types-flow-0.0.8.tgz> |
| `async-function@1.0.0` | <https://registry.npmjs.org/async-function/-/async-function-1.0.0.tgz> |
| `available-typed-arrays@1.0.7` | <https://registry.npmjs.org/available-typed-arrays/-/available-typed-arrays-1.0.7.tgz> |
| `axe-core@4.11.1` | <https://registry.npmjs.org/axe-core/-/axe-core-4.11.1.tgz> |
| `axobject-query@4.1.0` | <https://registry.npmjs.org/axobject-query/-/axobject-query-4.1.0.tgz> |
| `balanced-match@1.0.2` | <https://registry.npmjs.org/balanced-match/-/balanced-match-1.0.2.tgz> |
| `balanced-match@4.0.4` | <https://registry.npmjs.org/balanced-match/-/balanced-match-4.0.4.tgz> |
| `baseline-browser-mapping@2.10.8` | <https://registry.npmjs.org/baseline-browser-mapping/-/baseline-browser-mapping-2.10.8.tgz> |
| `brace-expansion@1.1.12` | <https://registry.npmjs.org/brace-expansion/-/brace-expansion-1.1.12.tgz> |
| `brace-expansion@5.0.4` | <https://registry.npmjs.org/brace-expansion/-/brace-expansion-5.0.4.tgz> |
| `braces@3.0.3` | <https://registry.npmjs.org/braces/-/braces-3.0.3.tgz> |
| `browserslist@4.28.1` | <https://registry.npmjs.org/browserslist/-/browserslist-4.28.1.tgz> |
| `call-bind-apply-helpers@1.0.2` | <https://registry.npmjs.org/call-bind-apply-helpers/-/call-bind-apply-helpers-1.0.2.tgz> |
| `call-bind@1.0.8` | <https://registry.npmjs.org/call-bind/-/call-bind-1.0.8.tgz> |
| `call-bound@1.0.4` | <https://registry.npmjs.org/call-bound/-/call-bound-1.0.4.tgz> |
| `callsites@3.1.0` | <https://registry.npmjs.org/callsites/-/callsites-3.1.0.tgz> |
| `caniuse-lite@1.0.30001780` | <https://registry.npmjs.org/caniuse-lite/-/caniuse-lite-1.0.30001780.tgz> |
| `chalk@4.1.2` | <https://registry.npmjs.org/chalk/-/chalk-4.1.2.tgz> |
| `client-only@0.0.1` | <https://registry.npmjs.org/client-only/-/client-only-0.0.1.tgz> |
| `color-convert@2.0.1` | <https://registry.npmjs.org/color-convert/-/color-convert-2.0.1.tgz> |
| `color-name@1.1.4` | <https://registry.npmjs.org/color-name/-/color-name-1.1.4.tgz> |
| `concat-map@0.0.1` | <https://registry.npmjs.org/concat-map/-/concat-map-0.0.1.tgz> |
| `convert-source-map@2.0.0` | <https://registry.npmjs.org/convert-source-map/-/convert-source-map-2.0.0.tgz> |
| `cross-spawn@7.0.6` | <https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.0.6.tgz> |
| `csstype@3.2.3` | <https://registry.npmjs.org/csstype/-/csstype-3.2.3.tgz> |
| `damerau-levenshtein@1.0.8` | <https://registry.npmjs.org/damerau-levenshtein/-/damerau-levenshtein-1.0.8.tgz> |
| `data-view-buffer@1.0.2` | <https://registry.npmjs.org/data-view-buffer/-/data-view-buffer-1.0.2.tgz> |
| `data-view-byte-length@1.0.2` | <https://registry.npmjs.org/data-view-byte-length/-/data-view-byte-length-1.0.2.tgz> |
| `data-view-byte-offset@1.0.1` | <https://registry.npmjs.org/data-view-byte-offset/-/data-view-byte-offset-1.0.1.tgz> |
| `debug@3.2.7` | <https://registry.npmjs.org/debug/-/debug-3.2.7.tgz> |
| `debug@4.4.3` | <https://registry.npmjs.org/debug/-/debug-4.4.3.tgz> |
| `deep-is@0.1.4` | <https://registry.npmjs.org/deep-is/-/deep-is-0.1.4.tgz> |
| `define-data-property@1.1.4` | <https://registry.npmjs.org/define-data-property/-/define-data-property-1.1.4.tgz> |
| `define-properties@1.2.1` | <https://registry.npmjs.org/define-properties/-/define-properties-1.2.1.tgz> |
| `detect-libc@2.1.2` | <https://registry.npmjs.org/detect-libc/-/detect-libc-2.1.2.tgz> |
| `doctrine@2.1.0` | <https://registry.npmjs.org/doctrine/-/doctrine-2.1.0.tgz> |
| `dunder-proto@1.0.1` | <https://registry.npmjs.org/dunder-proto/-/dunder-proto-1.0.1.tgz> |
| `electron-to-chromium@1.5.313` | <https://registry.npmjs.org/electron-to-chromium/-/electron-to-chromium-1.5.313.tgz> |
| `emoji-regex@9.2.2` | <https://registry.npmjs.org/emoji-regex/-/emoji-regex-9.2.2.tgz> |
| `enhanced-resolve@5.20.1` | <https://registry.npmjs.org/enhanced-resolve/-/enhanced-resolve-5.20.1.tgz> |
| `es-abstract@1.24.1` | <https://registry.npmjs.org/es-abstract/-/es-abstract-1.24.1.tgz> |
| `es-define-property@1.0.1` | <https://registry.npmjs.org/es-define-property/-/es-define-property-1.0.1.tgz> |
| `es-errors@1.3.0` | <https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz> |
| `es-iterator-helpers@1.3.1` | <https://registry.npmjs.org/es-iterator-helpers/-/es-iterator-helpers-1.3.1.tgz> |
| `es-object-atoms@1.1.1` | <https://registry.npmjs.org/es-object-atoms/-/es-object-atoms-1.1.1.tgz> |
| `es-set-tostringtag@2.1.0` | <https://registry.npmjs.org/es-set-tostringtag/-/es-set-tostringtag-2.1.0.tgz> |
| `es-shim-unscopables@1.1.0` | <https://registry.npmjs.org/es-shim-unscopables/-/es-shim-unscopables-1.1.0.tgz> |
| `es-to-primitive@1.3.0` | <https://registry.npmjs.org/es-to-primitive/-/es-to-primitive-1.3.0.tgz> |
| `escalade@3.2.0` | <https://registry.npmjs.org/escalade/-/escalade-3.2.0.tgz> |
| `escape-string-regexp@4.0.0` | <https://registry.npmjs.org/escape-string-regexp/-/escape-string-regexp-4.0.0.tgz> |
| `eslint-config-next@16.1.7` | <https://registry.npmjs.org/eslint-config-next/-/eslint-config-next-16.1.7.tgz> |
| `eslint-import-resolver-node@0.3.9` | <https://registry.npmjs.org/eslint-import-resolver-node/-/eslint-import-resolver-node-0.3.9.tgz> |
| `eslint-import-resolver-typescript@3.10.1` | <https://registry.npmjs.org/eslint-import-resolver-typescript/-/eslint-import-resolver-typescript-3.10.1.tgz> |
| `eslint-module-utils@2.12.1` | <https://registry.npmjs.org/eslint-module-utils/-/eslint-module-utils-2.12.1.tgz> |
| `eslint-plugin-import@2.32.0` | <https://registry.npmjs.org/eslint-plugin-import/-/eslint-plugin-import-2.32.0.tgz> |
| `eslint-plugin-jsx-a11y@6.10.2` | <https://registry.npmjs.org/eslint-plugin-jsx-a11y/-/eslint-plugin-jsx-a11y-6.10.2.tgz> |
| `eslint-plugin-react-hooks@7.0.1` | <https://registry.npmjs.org/eslint-plugin-react-hooks/-/eslint-plugin-react-hooks-7.0.1.tgz> |
| `eslint-plugin-react@7.37.5` | <https://registry.npmjs.org/eslint-plugin-react/-/eslint-plugin-react-7.37.5.tgz> |
| `eslint-scope@8.4.0` | <https://registry.npmjs.org/eslint-scope/-/eslint-scope-8.4.0.tgz> |
| `eslint-visitor-keys@3.4.3` | <https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-3.4.3.tgz> |
| `eslint-visitor-keys@4.2.1` | <https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-4.2.1.tgz> |
| `eslint-visitor-keys@5.0.1` | <https://registry.npmjs.org/eslint-visitor-keys/-/eslint-visitor-keys-5.0.1.tgz> |
| `eslint@9.39.4` | <https://registry.npmjs.org/eslint/-/eslint-9.39.4.tgz> |
| `espree@10.4.0` | <https://registry.npmjs.org/espree/-/espree-10.4.0.tgz> |
| `esquery@1.7.0` | <https://registry.npmjs.org/esquery/-/esquery-1.7.0.tgz> |
| `esrecurse@4.3.0` | <https://registry.npmjs.org/esrecurse/-/esrecurse-4.3.0.tgz> |
| `estraverse@5.3.0` | <https://registry.npmjs.org/estraverse/-/estraverse-5.3.0.tgz> |
| `esutils@2.0.3` | <https://registry.npmjs.org/esutils/-/esutils-2.0.3.tgz> |
| `fast-deep-equal@3.1.3` | <https://registry.npmjs.org/fast-deep-equal/-/fast-deep-equal-3.1.3.tgz> |
| `fast-glob@3.3.1` | <https://registry.npmjs.org/fast-glob/-/fast-glob-3.3.1.tgz> |
| `fast-json-stable-stringify@2.1.0` | <https://registry.npmjs.org/fast-json-stable-stringify/-/fast-json-stable-stringify-2.1.0.tgz> |
| `fast-levenshtein@2.0.6` | <https://registry.npmjs.org/fast-levenshtein/-/fast-levenshtein-2.0.6.tgz> |
| `fastq@1.20.1` | <https://registry.npmjs.org/fastq/-/fastq-1.20.1.tgz> |
| `fdir@6.5.0` | <https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz> |
| `file-entry-cache@8.0.0` | <https://registry.npmjs.org/file-entry-cache/-/file-entry-cache-8.0.0.tgz> |
| `fill-range@7.1.1` | <https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz> |
| `find-up@5.0.0` | <https://registry.npmjs.org/find-up/-/find-up-5.0.0.tgz> |
| `flat-cache@4.0.1` | <https://registry.npmjs.org/flat-cache/-/flat-cache-4.0.1.tgz> |
| `flatted@3.4.2` | <https://registry.npmjs.org/flatted/-/flatted-3.4.2.tgz> |
| `for-each@0.3.5` | <https://registry.npmjs.org/for-each/-/for-each-0.3.5.tgz> |
| `framer-motion@12.38.0` | <https://registry.npmjs.org/framer-motion/-/framer-motion-12.38.0.tgz> |
| `function-bind@1.1.2` | <https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz> |
| `function.prototype.name@1.1.8` | <https://registry.npmjs.org/function.prototype.name/-/function.prototype.name-1.1.8.tgz> |
| `functions-have-names@1.2.3` | <https://registry.npmjs.org/functions-have-names/-/functions-have-names-1.2.3.tgz> |
| `generator-function@2.0.1` | <https://registry.npmjs.org/generator-function/-/generator-function-2.0.1.tgz> |
| `gensync@1.0.0-beta.2` | <https://registry.npmjs.org/gensync/-/gensync-1.0.0-beta.2.tgz> |
| `get-intrinsic@1.3.0` | <https://registry.npmjs.org/get-intrinsic/-/get-intrinsic-1.3.0.tgz> |
| `get-proto@1.0.1` | <https://registry.npmjs.org/get-proto/-/get-proto-1.0.1.tgz> |
| `get-symbol-description@1.1.0` | <https://registry.npmjs.org/get-symbol-description/-/get-symbol-description-1.1.0.tgz> |
| `get-tsconfig@4.13.6` | <https://registry.npmjs.org/get-tsconfig/-/get-tsconfig-4.13.6.tgz> |
| `glob-parent@5.1.2` | <https://registry.npmjs.org/glob-parent/-/glob-parent-5.1.2.tgz> |
| `glob-parent@6.0.2` | <https://registry.npmjs.org/glob-parent/-/glob-parent-6.0.2.tgz> |
| `globals@14.0.0` | <https://registry.npmjs.org/globals/-/globals-14.0.0.tgz> |
| `globals@16.4.0` | <https://registry.npmjs.org/globals/-/globals-16.4.0.tgz> |
| `globalthis@1.0.4` | <https://registry.npmjs.org/globalthis/-/globalthis-1.0.4.tgz> |
| `gopd@1.2.0` | <https://registry.npmjs.org/gopd/-/gopd-1.2.0.tgz> |
| `graceful-fs@4.2.11` | <https://registry.npmjs.org/graceful-fs/-/graceful-fs-4.2.11.tgz> |
| `has-bigints@1.1.0` | <https://registry.npmjs.org/has-bigints/-/has-bigints-1.1.0.tgz> |
| `has-flag@4.0.0` | <https://registry.npmjs.org/has-flag/-/has-flag-4.0.0.tgz> |
| `has-property-descriptors@1.0.2` | <https://registry.npmjs.org/has-property-descriptors/-/has-property-descriptors-1.0.2.tgz> |
| `has-proto@1.2.0` | <https://registry.npmjs.org/has-proto/-/has-proto-1.2.0.tgz> |
| `has-symbols@1.1.0` | <https://registry.npmjs.org/has-symbols/-/has-symbols-1.1.0.tgz> |
| `has-tostringtag@1.0.2` | <https://registry.npmjs.org/has-tostringtag/-/has-tostringtag-1.0.2.tgz> |
| `hasown@2.0.2` | <https://registry.npmjs.org/hasown/-/hasown-2.0.2.tgz> |
| `hermes-estree@0.25.1` | <https://registry.npmjs.org/hermes-estree/-/hermes-estree-0.25.1.tgz> |
| `hermes-parser@0.25.1` | <https://registry.npmjs.org/hermes-parser/-/hermes-parser-0.25.1.tgz> |
| `ignore@5.3.2` | <https://registry.npmjs.org/ignore/-/ignore-5.3.2.tgz> |
| `ignore@7.0.5` | <https://registry.npmjs.org/ignore/-/ignore-7.0.5.tgz> |
| `import-fresh@3.3.1` | <https://registry.npmjs.org/import-fresh/-/import-fresh-3.3.1.tgz> |
| `imurmurhash@0.1.4` | <https://registry.npmjs.org/imurmurhash/-/imurmurhash-0.1.4.tgz> |
| `internal-slot@1.1.0` | <https://registry.npmjs.org/internal-slot/-/internal-slot-1.1.0.tgz> |
| `is-array-buffer@3.0.5` | <https://registry.npmjs.org/is-array-buffer/-/is-array-buffer-3.0.5.tgz> |
| `is-async-function@2.1.1` | <https://registry.npmjs.org/is-async-function/-/is-async-function-2.1.1.tgz> |
| `is-bigint@1.1.0` | <https://registry.npmjs.org/is-bigint/-/is-bigint-1.1.0.tgz> |
| `is-boolean-object@1.2.2` | <https://registry.npmjs.org/is-boolean-object/-/is-boolean-object-1.2.2.tgz> |
| `is-bun-module@2.0.0` | <https://registry.npmjs.org/is-bun-module/-/is-bun-module-2.0.0.tgz> |
| `is-callable@1.2.7` | <https://registry.npmjs.org/is-callable/-/is-callable-1.2.7.tgz> |
| `is-core-module@2.16.1` | <https://registry.npmjs.org/is-core-module/-/is-core-module-2.16.1.tgz> |
| `is-data-view@1.0.2` | <https://registry.npmjs.org/is-data-view/-/is-data-view-1.0.2.tgz> |
| `is-date-object@1.1.0` | <https://registry.npmjs.org/is-date-object/-/is-date-object-1.1.0.tgz> |
| `is-extglob@2.1.1` | <https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz> |
| `is-finalizationregistry@1.1.1` | <https://registry.npmjs.org/is-finalizationregistry/-/is-finalizationregistry-1.1.1.tgz> |
| `is-generator-function@1.1.2` | <https://registry.npmjs.org/is-generator-function/-/is-generator-function-1.1.2.tgz> |
| `is-glob@4.0.3` | <https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz> |
| `is-map@2.0.3` | <https://registry.npmjs.org/is-map/-/is-map-2.0.3.tgz> |
| `is-negative-zero@2.0.3` | <https://registry.npmjs.org/is-negative-zero/-/is-negative-zero-2.0.3.tgz> |
| `is-number-object@1.1.1` | <https://registry.npmjs.org/is-number-object/-/is-number-object-1.1.1.tgz> |
| `is-number@7.0.0` | <https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz> |
| `is-regex@1.2.1` | <https://registry.npmjs.org/is-regex/-/is-regex-1.2.1.tgz> |
| `is-set@2.0.3` | <https://registry.npmjs.org/is-set/-/is-set-2.0.3.tgz> |
| `is-shared-array-buffer@1.0.4` | <https://registry.npmjs.org/is-shared-array-buffer/-/is-shared-array-buffer-1.0.4.tgz> |
| `is-string@1.1.1` | <https://registry.npmjs.org/is-string/-/is-string-1.1.1.tgz> |
| `is-symbol@1.1.1` | <https://registry.npmjs.org/is-symbol/-/is-symbol-1.1.1.tgz> |
| `is-typed-array@1.1.15` | <https://registry.npmjs.org/is-typed-array/-/is-typed-array-1.1.15.tgz> |
| `is-weakmap@2.0.2` | <https://registry.npmjs.org/is-weakmap/-/is-weakmap-2.0.2.tgz> |
| `is-weakref@1.1.1` | <https://registry.npmjs.org/is-weakref/-/is-weakref-1.1.1.tgz> |
| `is-weakset@2.0.4` | <https://registry.npmjs.org/is-weakset/-/is-weakset-2.0.4.tgz> |
| `isarray@2.0.5` | <https://registry.npmjs.org/isarray/-/isarray-2.0.5.tgz> |
| `isexe@2.0.0` | <https://registry.npmjs.org/isexe/-/isexe-2.0.0.tgz> |
| `iterator.prototype@1.1.5` | <https://registry.npmjs.org/iterator.prototype/-/iterator.prototype-1.1.5.tgz> |
| `jiti@2.6.1` | <https://registry.npmjs.org/jiti/-/jiti-2.6.1.tgz> |
| `js-tokens@4.0.0` | <https://registry.npmjs.org/js-tokens/-/js-tokens-4.0.0.tgz> |
| `js-yaml@4.1.1` | <https://registry.npmjs.org/js-yaml/-/js-yaml-4.1.1.tgz> |
| `jsesc@3.1.0` | <https://registry.npmjs.org/jsesc/-/jsesc-3.1.0.tgz> |
| `json-buffer@3.0.1` | <https://registry.npmjs.org/json-buffer/-/json-buffer-3.0.1.tgz> |
| `json-schema-traverse@0.4.1` | <https://registry.npmjs.org/json-schema-traverse/-/json-schema-traverse-0.4.1.tgz> |
| `json-stable-stringify-without-jsonify@1.0.1` | <https://registry.npmjs.org/json-stable-stringify-without-jsonify/-/json-stable-stringify-without-jsonify-1.0.1.tgz> |
| `json5@1.0.2` | <https://registry.npmjs.org/json5/-/json5-1.0.2.tgz> |
| `json5@2.2.3` | <https://registry.npmjs.org/json5/-/json5-2.2.3.tgz> |
| `jsx-ast-utils@3.3.5` | <https://registry.npmjs.org/jsx-ast-utils/-/jsx-ast-utils-3.3.5.tgz> |
| `keyv@4.5.4` | <https://registry.npmjs.org/keyv/-/keyv-4.5.4.tgz> |
| `language-subtag-registry@0.3.23` | <https://registry.npmjs.org/language-subtag-registry/-/language-subtag-registry-0.3.23.tgz> |
| `language-tags@1.0.9` | <https://registry.npmjs.org/language-tags/-/language-tags-1.0.9.tgz> |
| `levn@0.4.1` | <https://registry.npmjs.org/levn/-/levn-0.4.1.tgz> |
| `lightningcss-android-arm64@1.31.1` | <https://registry.npmjs.org/lightningcss-android-arm64/-/lightningcss-android-arm64-1.31.1.tgz> |
| `lightningcss-darwin-arm64@1.31.1` | <https://registry.npmjs.org/lightningcss-darwin-arm64/-/lightningcss-darwin-arm64-1.31.1.tgz> |
| `lightningcss-darwin-x64@1.31.1` | <https://registry.npmjs.org/lightningcss-darwin-x64/-/lightningcss-darwin-x64-1.31.1.tgz> |
| `lightningcss-freebsd-x64@1.31.1` | <https://registry.npmjs.org/lightningcss-freebsd-x64/-/lightningcss-freebsd-x64-1.31.1.tgz> |
| `lightningcss-linux-arm-gnueabihf@1.31.1` | <https://registry.npmjs.org/lightningcss-linux-arm-gnueabihf/-/lightningcss-linux-arm-gnueabihf-1.31.1.tgz> |
| `lightningcss-linux-arm64-gnu@1.31.1` | <https://registry.npmjs.org/lightningcss-linux-arm64-gnu/-/lightningcss-linux-arm64-gnu-1.31.1.tgz> |
| `lightningcss-linux-arm64-musl@1.31.1` | <https://registry.npmjs.org/lightningcss-linux-arm64-musl/-/lightningcss-linux-arm64-musl-1.31.1.tgz> |
| `lightningcss-linux-x64-gnu@1.31.1` | <https://registry.npmjs.org/lightningcss-linux-x64-gnu/-/lightningcss-linux-x64-gnu-1.31.1.tgz> |
| `lightningcss-linux-x64-musl@1.31.1` | <https://registry.npmjs.org/lightningcss-linux-x64-musl/-/lightningcss-linux-x64-musl-1.31.1.tgz> |
| `lightningcss-win32-arm64-msvc@1.31.1` | <https://registry.npmjs.org/lightningcss-win32-arm64-msvc/-/lightningcss-win32-arm64-msvc-1.31.1.tgz> |
| `lightningcss-win32-x64-msvc@1.31.1` | <https://registry.npmjs.org/lightningcss-win32-x64-msvc/-/lightningcss-win32-x64-msvc-1.31.1.tgz> |
| `lightningcss@1.31.1` | <https://registry.npmjs.org/lightningcss/-/lightningcss-1.31.1.tgz> |
| `locate-path@6.0.0` | <https://registry.npmjs.org/locate-path/-/locate-path-6.0.0.tgz> |
| `lodash.merge@4.6.2` | <https://registry.npmjs.org/lodash.merge/-/lodash.merge-4.6.2.tgz> |
| `loose-envify@1.4.0` | <https://registry.npmjs.org/loose-envify/-/loose-envify-1.4.0.tgz> |
| `lru-cache@5.1.1` | <https://registry.npmjs.org/lru-cache/-/lru-cache-5.1.1.tgz> |
| `magic-string@0.30.21` | <https://registry.npmjs.org/magic-string/-/magic-string-0.30.21.tgz> |
| `math-intrinsics@1.1.0` | <https://registry.npmjs.org/math-intrinsics/-/math-intrinsics-1.1.0.tgz> |
| `merge2@1.4.1` | <https://registry.npmjs.org/merge2/-/merge2-1.4.1.tgz> |
| `micromatch@4.0.8` | <https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz> |
| `minimatch@10.2.4` | <https://registry.npmjs.org/minimatch/-/minimatch-10.2.4.tgz> |
| `minimatch@3.1.5` | <https://registry.npmjs.org/minimatch/-/minimatch-3.1.5.tgz> |
| `minimist@1.2.8` | <https://registry.npmjs.org/minimist/-/minimist-1.2.8.tgz> |
| `motion-dom@12.38.0` | <https://registry.npmjs.org/motion-dom/-/motion-dom-12.38.0.tgz> |
| `motion-utils@12.36.0` | <https://registry.npmjs.org/motion-utils/-/motion-utils-12.36.0.tgz> |
| `ms@2.1.3` | <https://registry.npmjs.org/ms/-/ms-2.1.3.tgz> |
| `nanoid@3.3.11` | <https://registry.npmjs.org/nanoid/-/nanoid-3.3.11.tgz> |
| `napi-postinstall@0.3.4` | <https://registry.npmjs.org/napi-postinstall/-/napi-postinstall-0.3.4.tgz> |
| `natural-compare@1.4.0` | <https://registry.npmjs.org/natural-compare/-/natural-compare-1.4.0.tgz> |
| `next@16.1.7` | <https://registry.npmjs.org/next/-/next-16.1.7.tgz> |
| `node-exports-info@1.6.0` | <https://registry.npmjs.org/node-exports-info/-/node-exports-info-1.6.0.tgz> |
| `node-releases@2.0.36` | <https://registry.npmjs.org/node-releases/-/node-releases-2.0.36.tgz> |
| `object-assign@4.1.1` | <https://registry.npmjs.org/object-assign/-/object-assign-4.1.1.tgz> |
| `object-inspect@1.13.4` | <https://registry.npmjs.org/object-inspect/-/object-inspect-1.13.4.tgz> |
| `object-keys@1.1.1` | <https://registry.npmjs.org/object-keys/-/object-keys-1.1.1.tgz> |
| `object.assign@4.1.7` | <https://registry.npmjs.org/object.assign/-/object.assign-4.1.7.tgz> |
| `object.entries@1.1.9` | <https://registry.npmjs.org/object.entries/-/object.entries-1.1.9.tgz> |
| `object.fromentries@2.0.8` | <https://registry.npmjs.org/object.fromentries/-/object.fromentries-2.0.8.tgz> |
| `object.groupby@1.0.3` | <https://registry.npmjs.org/object.groupby/-/object.groupby-1.0.3.tgz> |
| `object.values@1.2.1` | <https://registry.npmjs.org/object.values/-/object.values-1.2.1.tgz> |
| `optionator@0.9.4` | <https://registry.npmjs.org/optionator/-/optionator-0.9.4.tgz> |
| `own-keys@1.0.1` | <https://registry.npmjs.org/own-keys/-/own-keys-1.0.1.tgz> |
| `p-limit@3.1.0` | <https://registry.npmjs.org/p-limit/-/p-limit-3.1.0.tgz> |
| `p-locate@5.0.0` | <https://registry.npmjs.org/p-locate/-/p-locate-5.0.0.tgz> |
| `parent-module@1.0.1` | <https://registry.npmjs.org/parent-module/-/parent-module-1.0.1.tgz> |
| `path-exists@4.0.0` | <https://registry.npmjs.org/path-exists/-/path-exists-4.0.0.tgz> |
| `path-key@3.1.1` | <https://registry.npmjs.org/path-key/-/path-key-3.1.1.tgz> |
| `path-parse@1.0.7` | <https://registry.npmjs.org/path-parse/-/path-parse-1.0.7.tgz> |
| `picocolors@1.1.1` | <https://registry.npmjs.org/picocolors/-/picocolors-1.1.1.tgz> |
| `picomatch@2.3.1` | <https://registry.npmjs.org/picomatch/-/picomatch-2.3.1.tgz> |
| `picomatch@4.0.3` | <https://registry.npmjs.org/picomatch/-/picomatch-4.0.3.tgz> |
| `possible-typed-array-names@1.1.0` | <https://registry.npmjs.org/possible-typed-array-names/-/possible-typed-array-names-1.1.0.tgz> |
| `postcss@8.4.31` | <https://registry.npmjs.org/postcss/-/postcss-8.4.31.tgz> |
| `postcss@8.5.8` | <https://registry.npmjs.org/postcss/-/postcss-8.5.8.tgz> |
| `prelude-ls@1.2.1` | <https://registry.npmjs.org/prelude-ls/-/prelude-ls-1.2.1.tgz> |
| `prop-types@15.8.1` | <https://registry.npmjs.org/prop-types/-/prop-types-15.8.1.tgz> |
| `punycode@2.3.1` | <https://registry.npmjs.org/punycode/-/punycode-2.3.1.tgz> |
| `queue-microtask@1.2.3` | <https://registry.npmjs.org/queue-microtask/-/queue-microtask-1.2.3.tgz> |
| `react-dom@19.2.3` | <https://registry.npmjs.org/react-dom/-/react-dom-19.2.3.tgz> |
| `react-is@16.13.1` | <https://registry.npmjs.org/react-is/-/react-is-16.13.1.tgz> |
| `react-type-animation@3.2.0` | <https://registry.npmjs.org/react-type-animation/-/react-type-animation-3.2.0.tgz> |
| `react@19.2.3` | <https://registry.npmjs.org/react/-/react-19.2.3.tgz> |
| `reflect.getprototypeof@1.0.10` | <https://registry.npmjs.org/reflect.getprototypeof/-/reflect.getprototypeof-1.0.10.tgz> |
| `regexp.prototype.flags@1.5.4` | <https://registry.npmjs.org/regexp.prototype.flags/-/regexp.prototype.flags-1.5.4.tgz> |
| `resolve-from@4.0.0` | <https://registry.npmjs.org/resolve-from/-/resolve-from-4.0.0.tgz> |
| `resolve-pkg-maps@1.0.0` | <https://registry.npmjs.org/resolve-pkg-maps/-/resolve-pkg-maps-1.0.0.tgz> |
| `resolve@1.22.11` | <https://registry.npmjs.org/resolve/-/resolve-1.22.11.tgz> |
| `resolve@2.0.0-next.6` | <https://registry.npmjs.org/resolve/-/resolve-2.0.0-next.6.tgz> |
| `reusify@1.1.0` | <https://registry.npmjs.org/reusify/-/reusify-1.1.0.tgz> |
| `run-parallel@1.2.0` | <https://registry.npmjs.org/run-parallel/-/run-parallel-1.2.0.tgz> |
| `safe-array-concat@1.1.3` | <https://registry.npmjs.org/safe-array-concat/-/safe-array-concat-1.1.3.tgz> |
| `safe-push-apply@1.0.0` | <https://registry.npmjs.org/safe-push-apply/-/safe-push-apply-1.0.0.tgz> |
| `safe-regex-test@1.1.0` | <https://registry.npmjs.org/safe-regex-test/-/safe-regex-test-1.1.0.tgz> |
| `scheduler@0.27.0` | <https://registry.npmjs.org/scheduler/-/scheduler-0.27.0.tgz> |
| `semver@6.3.1` | <https://registry.npmjs.org/semver/-/semver-6.3.1.tgz> |
| `semver@7.7.4` | <https://registry.npmjs.org/semver/-/semver-7.7.4.tgz> |
| `set-function-length@1.2.2` | <https://registry.npmjs.org/set-function-length/-/set-function-length-1.2.2.tgz> |
| `set-function-name@2.0.2` | <https://registry.npmjs.org/set-function-name/-/set-function-name-2.0.2.tgz> |
| `set-proto@1.0.0` | <https://registry.npmjs.org/set-proto/-/set-proto-1.0.0.tgz> |
| `sharp@0.34.5` | <https://registry.npmjs.org/sharp/-/sharp-0.34.5.tgz> |
| `shebang-command@2.0.0` | <https://registry.npmjs.org/shebang-command/-/shebang-command-2.0.0.tgz> |
| `shebang-regex@3.0.0` | <https://registry.npmjs.org/shebang-regex/-/shebang-regex-3.0.0.tgz> |
| `side-channel-list@1.0.0` | <https://registry.npmjs.org/side-channel-list/-/side-channel-list-1.0.0.tgz> |
| `side-channel-map@1.0.1` | <https://registry.npmjs.org/side-channel-map/-/side-channel-map-1.0.1.tgz> |
| `side-channel-weakmap@1.0.2` | <https://registry.npmjs.org/side-channel-weakmap/-/side-channel-weakmap-1.0.2.tgz> |
| `side-channel@1.1.0` | <https://registry.npmjs.org/side-channel/-/side-channel-1.1.0.tgz> |
| `source-map-js@1.2.1` | <https://registry.npmjs.org/source-map-js/-/source-map-js-1.2.1.tgz> |
| `stable-hash@0.0.5` | <https://registry.npmjs.org/stable-hash/-/stable-hash-0.0.5.tgz> |
| `stop-iteration-iterator@1.1.0` | <https://registry.npmjs.org/stop-iteration-iterator/-/stop-iteration-iterator-1.1.0.tgz> |
| `string.prototype.includes@2.0.1` | <https://registry.npmjs.org/string.prototype.includes/-/string.prototype.includes-2.0.1.tgz> |
| `string.prototype.matchall@4.0.12` | <https://registry.npmjs.org/string.prototype.matchall/-/string.prototype.matchall-4.0.12.tgz> |
| `string.prototype.repeat@1.0.0` | <https://registry.npmjs.org/string.prototype.repeat/-/string.prototype.repeat-1.0.0.tgz> |
| `string.prototype.trim@1.2.10` | <https://registry.npmjs.org/string.prototype.trim/-/string.prototype.trim-1.2.10.tgz> |
| `string.prototype.trimend@1.0.9` | <https://registry.npmjs.org/string.prototype.trimend/-/string.prototype.trimend-1.0.9.tgz> |
| `string.prototype.trimstart@1.0.8` | <https://registry.npmjs.org/string.prototype.trimstart/-/string.prototype.trimstart-1.0.8.tgz> |
| `strip-bom@3.0.0` | <https://registry.npmjs.org/strip-bom/-/strip-bom-3.0.0.tgz> |
| `strip-json-comments@3.1.1` | <https://registry.npmjs.org/strip-json-comments/-/strip-json-comments-3.1.1.tgz> |
| `styled-jsx@5.1.6` | <https://registry.npmjs.org/styled-jsx/-/styled-jsx-5.1.6.tgz> |
| `supports-color@7.2.0` | <https://registry.npmjs.org/supports-color/-/supports-color-7.2.0.tgz> |
| `supports-preserve-symlinks-flag@1.0.0` | <https://registry.npmjs.org/supports-preserve-symlinks-flag/-/supports-preserve-symlinks-flag-1.0.0.tgz> |
| `tailwindcss@4.2.1` | <https://registry.npmjs.org/tailwindcss/-/tailwindcss-4.2.1.tgz> |
| `tapable@2.3.0` | <https://registry.npmjs.org/tapable/-/tapable-2.3.0.tgz> |
| `tinyglobby@0.2.15` | <https://registry.npmjs.org/tinyglobby/-/tinyglobby-0.2.15.tgz> |
| `to-regex-range@5.0.1` | <https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz> |
| `ts-api-utils@2.4.0` | <https://registry.npmjs.org/ts-api-utils/-/ts-api-utils-2.4.0.tgz> |
| `tsconfig-paths@3.15.0` | <https://registry.npmjs.org/tsconfig-paths/-/tsconfig-paths-3.15.0.tgz> |
| `tslib@2.8.1` | <https://registry.npmjs.org/tslib/-/tslib-2.8.1.tgz> |
| `type-check@0.4.0` | <https://registry.npmjs.org/type-check/-/type-check-0.4.0.tgz> |
| `typed-array-buffer@1.0.3` | <https://registry.npmjs.org/typed-array-buffer/-/typed-array-buffer-1.0.3.tgz> |
| `typed-array-byte-length@1.0.3` | <https://registry.npmjs.org/typed-array-byte-length/-/typed-array-byte-length-1.0.3.tgz> |
| `typed-array-byte-offset@1.0.4` | <https://registry.npmjs.org/typed-array-byte-offset/-/typed-array-byte-offset-1.0.4.tgz> |
| `typed-array-length@1.0.7` | <https://registry.npmjs.org/typed-array-length/-/typed-array-length-1.0.7.tgz> |
| `typescript-eslint@8.57.1` | <https://registry.npmjs.org/typescript-eslint/-/typescript-eslint-8.57.1.tgz> |
| `typescript@5.9.3` | <https://registry.npmjs.org/typescript/-/typescript-5.9.3.tgz> |
| `unbox-primitive@1.1.0` | <https://registry.npmjs.org/unbox-primitive/-/unbox-primitive-1.1.0.tgz> |
| `undici-types@6.21.0` | <https://registry.npmjs.org/undici-types/-/undici-types-6.21.0.tgz> |
| `unrs-resolver@1.11.1` | <https://registry.npmjs.org/unrs-resolver/-/unrs-resolver-1.11.1.tgz> |
| `update-browserslist-db@1.2.3` | <https://registry.npmjs.org/update-browserslist-db/-/update-browserslist-db-1.2.3.tgz> |
| `uri-js@4.4.1` | <https://registry.npmjs.org/uri-js/-/uri-js-4.4.1.tgz> |
| `which-boxed-primitive@1.1.1` | <https://registry.npmjs.org/which-boxed-primitive/-/which-boxed-primitive-1.1.1.tgz> |
| `which-builtin-type@1.2.1` | <https://registry.npmjs.org/which-builtin-type/-/which-builtin-type-1.2.1.tgz> |
| `which-collection@1.0.2` | <https://registry.npmjs.org/which-collection/-/which-collection-1.0.2.tgz> |
| `which-typed-array@1.1.20` | <https://registry.npmjs.org/which-typed-array/-/which-typed-array-1.1.20.tgz> |
| `which@2.0.2` | <https://registry.npmjs.org/which/-/which-2.0.2.tgz> |
| `word-wrap@1.2.5` | <https://registry.npmjs.org/word-wrap/-/word-wrap-1.2.5.tgz> |
| `yallist@3.1.1` | <https://registry.npmjs.org/yallist/-/yallist-3.1.1.tgz> |
| `yocto-queue@0.1.0` | <https://registry.npmjs.org/yocto-queue/-/yocto-queue-0.1.0.tgz> |
| `zod-validation-error@4.0.2` | <https://registry.npmjs.org/zod-validation-error/-/zod-validation-error-4.0.2.tgz> |
| `zod@4.3.6` | <https://registry.npmjs.org/zod/-/zod-4.3.6.tgz> |

</details>
