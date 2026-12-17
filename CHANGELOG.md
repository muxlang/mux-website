# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## 2026-12-17

### Changed

- Document the date/time formats, ranges, and timezone behavior shipped with
  the Jiff runtime in compiler v0.16.0.

### Fixed

- Split long documentation tables into searchable chunks so diagnostic codes
  near the end of the registry can be found by the assistant.
- Retry diagnostic searches with the code and message when a pasted compiler
  error has no exact code match in the first search.
- Deploy the production documentation assistant with the validated index and
  website so search fixes reach the live service.

## 2026-12-16

### Fixed

- Update the locked Vite and semver dependencies to clear the newly reported
  development-server and range-parsing security advisories.

## 2026-12-13

### Changed

- Update Docusaurus to the latest canary compatible with Node 24 and use its
  current code-block types and configuration.
- Update the Worker tooling and website dependency locks to remove reported
  npm advisories. Use the patched CSS selector parser across Cheerio and SVGO.

## 2026-10-21

### Changed

- Update the language-server guide for the features in compiler v0.14.0.

## 2026-10-08

### Changed

- Document the maintained Neovim plugin and VS Code extension installation
  paths, including the compiler's released LSP support.

## 2026-09-27

### Changed

- Document the formatter, `mux-project.json` settings, and check mode.
- Document that Mux binary expressions may continue after a trailing operator,
  while leading-operator continuations remain invalid.

## 2026-09-10

### Changed

- **WebSocket fragmentation is documented.** `WebSocketFrame.reassemble` now
  provides bounded decoded-frame reassembly while long-lived connection I/O
  remains a separate transport concern.
- **Monaco operator highlighting matches Mux syntax.** Unsupported `?`, `~`,
  and `^` characters are no longer presented as operators, and `:` is treated
  as punctuation rather than an operator.
- **Byte syntax is highlighted consistently.** Monaco and Shiki now recognize
  the `byte` and `bytes` types and the `b"..."` bytes literal.
- **SQL placeholder rewriting rejects unterminated block comments.** Positional
  and named parameter paths now fail before provider execution, keeping
  malformed statements consistent across drivers.
- **Chunked request trailers are validated and bounded.** Trailer fields now
  count against the configured header budget, reject malformed names/values,
  and cannot override `Content-Length` or `Transfer-Encoding` framing.
- **Typed class JSON decoding handles nullable list entries.**
  `list<optional<T>>` maps JSON `null` to `none` while decoding other entries
  as `some(T)`, matching the declared nested shape.
- **The stdlib import example names every current module.** The root namespace
  example now includes the nested HTTP, TLS, JSON, and CSV modules that were
  omitted from its inventory comment.
- **Standard-library navigation is complete.** The index and sidebar now expose
  every current documentation page, including `std.env`, `std.sync`, and the
  CLI, encoding, filesystem, logging, process, regex, TLS, URL, UUID, and
  crypto modules. The docs indexer uses the same section assignments as the
  sidebar, including the `where-clauses` and testing guides.
- The docs indexer now explicitly assigns the strings guide and the TLS/log
  standard-library pages, keeping all scoped sidebar documents in a known
  section instead of relying on fallback placement.
- **JSON and SQL boundary behavior is documented.** JSON duplicate-key policies
  (`Reject`, `First`, and `Last`) and provider-aware SQL constraint errors now
  match the compiler/runtime APIs and their executable fixtures.
- **Constructor guidance matches the language.** The expressions reference no
  longer presents `list<T>.new()` as a valid collection construction form;
  built-in collections use literals, while `.new()` remains for zero-argument
  class construction.
- **I/O constructor failures are typed.** Filesystem-backed readers and writers
  document their native error categories and operation context through
  `IoError.kind` and `IoError.operation`.
- **HTTP body and response framing are documented precisely.** Reader-backed
  request bodies stream incrementally and are single-use, while the HTTP/1.x
  response writer rejects ambiguous transfer framing, requires `close` in any
  caller-supplied `Connection` header, and enforces bodyless `304`/zero-length
  `205` responses. Buffered request byte bodies are capped at 16 MiB; larger
  uploads use an explicitly bounded reader.
- **SQL parameter examples preserve Unicode text.** Placeholder rewriting now
  leaves non-ASCII statements unchanged while still validating parameter shape.

### Fixed

- **Unterminated docs code fences now fail the snippet check.** A missing
  closing fence can no longer make a Mux example disappear from the compile
  audit silently.

## 2026-08-29

### Added

- **Durable Worker rate limiting.** Production chat requests use a per-IP
  Durable Object cooldown that is consistent across isolates and fail closed if
  the binding is unavailable. Local development retains its in-memory fallback.

## [0.6.0] - 2026-08-20

### Added

- **Typed deserialization is documented.** `classes.md` gains `from_json`,
  `list_from_json` and `list_from_csv`: the rules for missing and optional
  fields, the shapes understood (nested classes, lists, optionals), the `Json`
  escape hatch for heterogeneous arrays, and why CSV differs - a cell is text,
  so a column is parsed rather than type-checked and cannot hold a nested class.

### Fixed

- **The JSON accessor page said `optional`.** The accessors return
  `result<T, string>`, and the error names what was actually there. The examples
  move from `some`/`none` to `ok`/`err`, and the page now points at the class
  path for documents whose shape can be described, since the error there names
  the field as well (muxlang/mux-compiler#404).

### Changed

- **An identifier can begin with an underscore.** `docs/reference/lexical-structure.md`
  said identifiers "must start with a letter" and showed `_123` as an error. The
  rule is now `[a-zA-Z][a-zA-Z0-9_]* | _[a-zA-Z0-9_]+`, and the page separates a
  lone `_` (the placeholder, which does not bind) from a name that merely starts
  with one (an ordinary identifier). Shiki's identifier rules follow the
  canonical spec. Closes muxlang/mux-context#46.

### Fixed

- **`returns <Type>` and `const <Type> <name>` are highlighted again.** Both
  Shiki rules ended in `\b` written as a JSON escape rather than `\\b`, so the
  pattern ended in a literal backspace (U+0008) and could never match.

## [0.5.0] - 2026-07-13

First release of `mux-website` as a standalone, independently versioned repo,
extracted from the former monorepo. The site version lives in `package.json` and
is shown in the footer; it tracks the docs site, not the compiler.

### Added

- **Where-clause documentation**: The language guide now documents where-clause
  constraints (#19).
- **Monaco + Shiki keyword parity check**: CI parity-checks the Monaco and Shiki
  keyword sets against the canonical `syntax-matrix.json` so highlighting cannot
  drift from the spec (#10).
- **GitHub Pages deploy workflow**: Added a Pages deploy workflow (with job-scoped
  permissions).

### Changed

- **Search**: Replaced the search plugin with `@easyops-cn/docusaurus-search-local`
  (#23).
- **Cold-start UX**: Pre-warm the playground API and show a staged status message so
  the first compile feels responsive (#22).
- **Standalone repo setup**: Established as an independent repo with CLAUDE.md/AGENTS
  linking the muxlang/mux-context hub.

### Fixed

- **Terminal editor height cutoff** (#21).
- **Install command overflow** on the home screen (#20).
- **Ligatures and Ctrl handling** in the editor (#8).
- **Popup and terminal behavior** in the chat widget (#7).
- **Missing returns** across documentation examples (#6).

---

> **Independent multi-repo versioning begins at 0.5.0.** Entries below are inherited
> from the pre-split (monorepo-era) compiler changelog and are shared history, not
> specific to `mux-website`.

---

## [0.4.1] - 2026-06-27

### Fixed

- **Windows CI linker failure (`xml2.lib`)**: The conda-forge `libxml2` packages do not install any `.lib` import library into `Library/lib/`, causing `LNK1181: cannot open input file 'xml2.lib'` on `windows-latest` runners. Fixed by adding a dedicated step after MSVC toolchain setup that generates `xml2.lib` from the installed `libxml2*.dll` using `dumpbin /exports` and `lib.exe`.

## [0.4.0] - 2026-06-26

### Added

- **Mux AI documentation assistant**: In-docs chat widget powered by a Cloudflare Worker (RAG over `mux-website/docs/` via Vectorize + Llama 3.3 70B). Answers Mux questions with citations, explains compiler errors, and rejects off-topic queries. Includes `tools/docs-indexer/` for re-indexing and `tools/retrieval-test/` eval harness (8/8 retrieval, 19/19 error-explainer). Full runbook in `workers/mux-ai/README.md`.
- **DSA stdlib expanded**: Added `algorithm.mux` (generic graph algorithms: topological sort, cycle detection, DFS, BFS), `graph.mux` (adjacency-list directed graph), `bintree.mux` (binary tree with inorder/preorder/postorder traversals), `heap.mux` (min/max heap), `queue.mux` (FIFO), `stack.mux` (LIFO), and `collection.mux` (base Collection interface). Closes #203.
- **`to_char()` conversion method**: Implemented `string.to_char() -> result<char, string>` and `int.to_char() -> char` (Unicode code-point to char). Closes #207.
- **`to_list()` on set and map**: `set<T>.to_list()` and `map<K,V>.to_list()` now registered and callable. Closes #209.

### Changed

- **LLVM upgraded from 17 to 22**: Migrated inkwell dependency and all CI/build tooling to LLVM 22, which is more broadly available and actively maintained. Closes #215.
- **Dead code elimination**: Unused symbols (variables, classes, enums, functions, generics) are no longer emitted to LLVM IR, reducing binary size and intermediate output. Closes #200.
- **Minimal end-user installation**: End-user installs now ship only the compiler binary and runtime; development tooling (LLVM, clang, analysis tools) is separated into the dev setup path. Closes #193.
- **God Object refactor**: Broke down oversized structs/impls in the compiler (semantic analyzer, codegen context) into smaller focused components. Closes #194.
- **Improved error messages for collection types**: Set and map type errors now display `set<T>` and `map<K,V>` instead of raw brace-syntax (`{char}`, `{string: int}`). Closes #210.
- **Improved error for `.new()` on built-in collections**: Calling `list.new()`, `map.new()`, or `set.new()` now emits a helpful diagnostic suggesting `[]` or `{}` literal syntax instead of a generic undefined-type error. Closes #204.
- **SonarQube and Greptile cleanups**: Addressed code quality findings across multiple passes: god-object decomposition, vulnerability dependency updates, and ESLint/security-hotspot fixes in the website.

### Fixed

- **`void` functions require explicit `return`**: Functions declared `returns void` without a `return` statement now produce a compile-time error instead of silently compiling. Closes #211.
- **Map `{}` literal compiled as Set**: `map<K,V> m = {}` previously produced a `Value::Set` at runtime, causing segfaults on map operations. Fixed by resolving `{}` type contextually during semantic analysis (`SetOrMapLiteral`) so codegen emits `mux_new_map` vs `mux_new_set` correctly.
- **Struct layout corruption in interface-implementing classes**: Inline constructor initialization used positional field indices instead of the interface-aware field map, causing the first real field's data to overwrite the vtable slot. Affected all classes implementing interfaces.
- **Non-primitive field initialization in class constructors**: Non-generic class constructors (e.g., `Graph.new()`) zero-initialized `list`/`map`/`set` fields as null instead of real empty collections.
- **Generic class vtable generation crash**: `generate_class_vtables()` attempted to build vtables using unspecialized method names (e.g., `Graph.len`) which do not exist; generic classes only have monomorphized instances. Vtable generation is now skipped for generic classes (interfaces use static dispatch).
- **Cross-module import ordering**: `collect_hoistable_declarations()` ran before imports were resolved, so classes in a file could not see imported interfaces during the hoisting pass. Imports are now processed during hoisting; `expression_type_overrides` from submodules are also merged so empty `{}` literals are correctly disambiguated. Closes #203.
- **`Type::Module` panic**: `resolve_type_with_seen()` and `llvm_type_from_resolved_type()` panicked on `Type::Module` instead of returning `Err`, breaking `module.CONST.method()` call patterns.
- **Website frontend examples**: Audited and corrected all code examples and interactive demos on the documentation site; removed a stale debug log from the compiler.
- **Dependency vulnerabilities**: Updated website and tooling dependencies to resolve known CVEs.

## [0.3.2] - 2026-06-13

### Changed

- **SonarQube quality issues resolved**: Replaced `unreachable!()` in `deep_clone_value` for `Value::Object` inside containers, fixed UB in sync unlock arm, replaced 7 `.expect()` calls with proper error propagation, and extracted duplicate constructor helpers.
- **Code duplication reduced**: Overall project duplication dropped from 4.5% to 3.9%. Extracted module-level expression helpers in `methods.rs`, merged duplicate equality and return value arms in `statements.rs`, and added signature macros to compact ~40 runtime function declarations.
- **Version metadata updated**: All configuration files bumped from 0.3.1 to 0.3.2.

### Fixed

- **Segfault when running `cargo test`**: `LD_LIBRARY_PATH` was checked before `DT_RUNPATH`, so the workspace `.so` was loaded instead of the cached release `.so`. Added `-Wl,--disable-new-dtags` to force `DT_RPATH`, which is checked before `LD_LIBRARY_PATH`.
- **LLD linker flags**: Removed `-no-pie` flag to fix LLD compatibility on modern Linux distributions.

## [0.3.0] - 2026-05-07

### Added

- **Syntax highlighting support**: Added TextMate and Tree-sitter grammar support with setup guidance for VSCode, Sublime Text, JetBrains, Neovim, and Helix.
- **Setup documentation**: New `mux-website/docs/setup.md` with language installation and editor configuration guides.

### Changed

- **Profiling decoupled**: Removed built-in profiling infrastructure (`mux-profiling` crate) from compiler and runtime. Profiling now uses external tools (perf, Instruments, WPA) only.
- **Code quality improvements**: Pinned GitHub Actions versions, added `--locked` to cargo commands, added Cargo.lock files, refactored Python and JavaScript generators to fix SonarQube findings.

### Fixed

- **Code review cleanup**: Removed orphaned profiling scripts, cleaned up empty scope blocks in compiler, and fixed numbered list in CONTRIBUTING.md.

## [0.2.1] - 2026-04-22

### Changed

- **Compiler maintainability work**: Reduced complexity across compiler modules with a broad cleanup and refactor pass.
- **Standard library internals**: Refactored and optimized stdlib implementations for better consistency and maintainability.
- **Developer workflow and project metadata**: Updated AI agent guidance, OpenCode configuration, and supporting repository automation files.
- **Documentation and website updates**: Improved README content and landing page structure, examples, and installation guidance.

### Fixed

- **Codegen regressions**: Fixed recent LLVM IR generation regressions and related import handling issues.
- **Website behavior**: Corrected landing page rendering details, including list key usage and stack example behavior.
- **Build and CI support scripts**: Fixed tooling and script issues affecting local and CI workflows.
- **Versioning release prep**: Synced release metadata and version-related files for `0.2.1`.

### Security

- **Dependency and vulnerability updates**: Applied dependency maintenance and vulnerability fixes, including Dependabot-driven updates.
- **Static analysis cleanup**: Addressed SonarCloud findings and code quality issues across the codebase.

## [0.2.0] - 2026-03-24

### Added

- **Standard library**: Full implementation of standard library modules (`math`, `io`, `net`, `sql`, `random`, `datetime`, `dsa`).
- **Data structures library**: New `dsa` module with binary tree, graph, and other data structures.
- **SQL support**: SQL client functionality for database interactions.
- **HTTP client**: Built‑in HTTP client for making web requests.
- **Network server architecture**: Foundation for building network servers.
- **JSON, CSV, and environment utilities**: Tools for handling JSON, CSV, and environment variables.
- **Networking primitives**: Low‑level networking building blocks.
- **IO stdlib library**: Standard I/O operations.
- **Error message improvements**: More helpful and context‑aware error messages.
- **Refactored codebase to Rust idioms**: Improved readability and maintainability.
- **CI improvements**: Fixed continuous integration pipelines.
- **Project tooling & hooks**: Updated pre‑commit hooks and development tooling.

### Changed

- **Upgraded to LLVM 17** (already present, but now formally documented).
- **Improved installation process**: Better installer scripts and platform detection.
- **Simplified project structure**: Cleanup of repository layout.

### Fixed

- **Numerous bug fixes** across the compiler and runtime.
- **Reference counting issues**: Fixed memory management bugs.
- **Type checking edge cases**: Corrected handling of complex type scenarios.
- **Code generation correctness**: Fixed issues with LLVM IR generation.
- **Exhaustiveness checking in match statements**: Guards and wildcards now work correctly.
- **Class and interface resolution**: Fixed bugs in type hierarchy.

### Security

- **Resolved dependabot alerts** (see PR #140).

## [0.1.2] - 2026-02-08

### Added

- **Match as switch statement**: Extended `match` to work as a switch statement for any type (not just enums).
- **Improved pattern matching**: Enhanced exhaustiveness checking and guard support.

### Fixed

- **Reference and chaining fixes**: Resolved issues with reference handling and method chaining.
- **Function return handling**: Corrected return value processing.
- **Class‑related bugs**: Fixed errors in class instantiation and inheritance.
- **Frontend cleanup**: Removed erroneous information from error messages.

## [0.1.1] - 2026-02-07

### Fixed

- **Crates.io publishing**: Fixed configuration and metadata for publishing to crates.io.
- **Build updates**: Adjusted build scripts for proper release artifacts.

## [0.1.0] - 2026-02-07

### Added

- **Initial public release** of the Mux compiler and runtime.
- **Core language features**: Static typing, generics, pattern matching, error handling (`result<T,E>`, `optional<T>`).
- **LLVM‑based code generation**: Produces native executables.
- **Reference‑counted memory management**: Automatic memory safety.
- **Basic standard library**: Collections, string operations, I/O.
- **Installer scripts** for Linux, macOS, and Windows.
- **Documentation website** (mux‑lang.dev) with language specification.

### Known Issues

- No LSP or code formatter yet.
- Standard library is minimal.
- Breaking changes expected.
