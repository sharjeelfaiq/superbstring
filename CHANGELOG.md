# Changelog

All notable changes to SuperbString will be documented in this file.

This project follows the spirit of [Keep a Changelog](https://keepachangelog.com/) and uses semantic versioning for release planning.

## [Unreleased]

### Changed

- `base64Encode`, `base64Decode`, and `compare` now encode and decode UTF-8 text via `TextEncoder` and `TextDecoder` instead of passing raw strings to `btoa` and `atob`. ASCII output is unchanged, non-ASCII input produces UTF-8 Base64 bytes (for example, `base64Encode("é")` is `"w6k="`), `base64Decode` preserves a leading BOM and throws on invalid UTF-8 bytes, and `compare` returns `false` for invalid Base64 or invalid UTF-8 bytes. This is a breaking change for the next major version.

## [2.7.7]

### Fixed

- `extractUrls` recognizes mixed-case HTTP and HTTPS schemes and preserves the original URL text.

## [2.7.6]

### Changed

- The source is split into modules by category. The exported functions and types, and their behavior, are unchanged. With `require`, the exports are now read-only, as they already were with `import`, so a test spy cannot replace them on the module object.

### Fixed

- `removeExtraSpaces` preserves a space before a period directly followed by a letter or digit.
- `extractCodeBlocks` removes the surrounding list indentation from fenced code and preserves deeper indentation. Spaces before a closing fence no longer appear as an extra line.
- `stripHtml` now separates text around `<title>`, `<legend>`, `<caption>`, `<dialog>`, `<hgroup>`, `<menu>`, and `<optgroup>` with a newline.
- `extractUrls` stops at the first unmatched `)` in Markdown links while keeping balanced parentheses inside URLs and continuing to extract any URL that follows. It stays fast on text with many adjacent links.
- `extractCodeBlocks` and `removeCodeBlocks` ignore paired inline backtick runs when looking for an opening fence, preserving the following prose and code blocks.

## [2.7.5]

### Fixed

- `extractCodeBlocks` and `removeCodeBlocks` support fences longer than three backticks. A block now closes at the first run of backticks that is at least as long as the opening fence and ends its line, so backticks inside the code no longer cut the block short.
- `extractJson` no longer throws on a string with millions of escaped characters.

## [2.7.4]

### Fixed

- `removeDuplicateLines` preserves blank lines instead of treating them as duplicates, and drops extra blank lines left behind when a repeated line is removed.
- `sentenceCase` requires whitespace after sentence-ending punctuation and capitalizes Unicode letters.
- `extractUrls` splits Markdown link pairs and trims unbalanced trailing `]` and `*` wrappers while keeping balanced brackets such as query arrays and IPv6 hosts intact.
- `stripHtml` separates table cells (`<td>`/`<th>`) with a space, adds `<option>`, `<summary>`, and `<details>` as block breaks, and removes `<!DOCTYPE ...>` declarations.

## [2.7.3]

### Fixed

- `removeCodeBlocks` preserves blank lines between paragraphs and avoids collapsing unrelated line breaks across the whole string.
- `extractUrls` trims unbalanced trailing closing parentheses and trailing backticks iteratively without rescanning long punctuation runs.

## [2.7.2]

### Fixed

- `removeExtraSpaces` preserves spaces before brackets, currency signs, operators, and accented letters while still removing spaces before closing punctuation.
- `stripHtml` puts a newline where a block element or `<br>` separated text, removes `<script>` and `<style>` with their content, and handles `>` inside quoted attribute values.

## [2.7.1]

### Fixed

- `safeJsonParse<T>` now returns `T` when you pass a fallback and `T | null` when you don't. Before, the result was always `unknown`, so it needed a cast. Calls without a type parameter still return `unknown`, and runtime behavior is unchanged.

## [2.7.0]

### Added

- ES module build alongside CommonJS, so bundlers can remove unused functions.

### Compatibility

- An `exports` map was added. `superbstring`, `superbstring/dist/index.js`, and `superbstring/package.json` are the supported import paths.

## [2.6.0]

### Added

- `chunkText` accepts an options object with a `length` function, so chunks can be measured in tokens.
- `extractJson` finds and parses the first JSON object or array in a text.

### Fixed

- `chunkText` no longer hangs when the maximum length is missing or invalid. It throws a `TypeError`.
- `chunkText` and `truncate` no longer split emoji and other surrogate pairs.
- `chunkText` with `overlap` breaks at whitespace instead of inside words.
- `removeMarkdown` keeps `snake_case` names, URLs, math, and code content unchanged.
- `stripHtml`, `extractEmails`, and `removeMarkdown` no longer slow down sharply on long input with unclosed syntax.

### Compatibility

- `chunkText` results with `overlap` differ from earlier versions because chunks now follow word boundaries.
- No runtime dependencies added.

## [2.5.1]

### Changed

- Redesigned the README for usability and discovery.

## [2.5.0]

- Version bump only. No code changes since 2.4.0.

## [2.4.0]

### Added

- Imported compatible case-conversion utilities from `case-string`: `lowerCase`, `upperCase`, `reverseTitleCase`, `invertCase`, `constantCase`, `pascalSnakeCase`, `trainCase`, `dotCase`, `pathCase`, `alternateCase1`, `alternateCase2`, `toggleCase`, `noCase`, and `sentenceCase`.
- Added migration-friendly `case-string` API names where they are useful and predictable.

### Changed

- Expanded npm keywords for case-conversion discoverability.

### Compatibility

- No breaking changes.
- No runtime dependencies added.

## [2.3.0]

### Added

- Added case conversion utilities: `camelCase`, `pascalCase`, `snakeCase`, `kebabCase`, `titleCase`, and `capitalize`.
- Added counting utilities: `wordCount`, `charCount`, and `sentenceCount`.
- Added cleanup utilities: `removeDuplicateLines` and `normalizeUnicode`.
- Added `isSlug` for lowercase URL slug validation.

### Compatibility

- No breaking changes.
- No runtime dependencies added.

## [2.2.0]

### Added

- Added lightweight AI, LLM, and RAG text-processing utilities.
- Added text normalization utilities: `normalizeWhitespace` and `normalizeLineEndings`.
- Added content cleanup utilities: `stripHtml`, `removeMarkdown`, and `removeCodeBlocks`.
- Added structured extraction utilities: `extractUrls`, `extractEmails`, and `extractCodeBlocks`.
- Added context preparation utilities: `splitIntoParagraphs`, `chunkText`, and `truncateWords`.
- Added `safeJsonParse` for JSON parsing without throwing.

### Compatibility

- No breaking changes.
- No runtime dependencies added.

## [2.1.4]

### Changed

- Improved npm SEO metadata for better package discoverability.
- Improved README structure, wording, and examples.
- Added professional README badges.
- Improved package metadata for search, positioning, and install conversion.

## [2.1.3]

### Added

- Added TypeScript declaration generation.
- Added test suite coverage for the public API.
- Added ISC `LICENSE` file.

### Changed

- Improved npm publish safety and package contents.
- Optimized package metadata and distribution settings.
- Cleaned repository publishing configuration.
