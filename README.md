# Urlatlas

[![codecov](https://codecov.io/gh/macieklamberski/urlatlas/branch/main/graph/badge.svg)](https://codecov.io/gh/macieklamberski/urlatlas)
[![npm version](https://img.shields.io/npm/v/urlatlas.svg)](https://www.npmjs.com/package/urlatlas)
[![license](https://img.shields.io/npm/l/urlatlas.svg)](https://github.com/macieklamberski/urlatlas/blob/main/LICENSE)

Per-platform feed URL knowledge: the feeds a platform serves, the spellings that are one feed, and how to read its URLs.

## Installation

```bash
npm install urlatlas
```

## URL patterns

A table is a [urlmason](https://github.com/macieklamberski/urlmason) table, and its rows write their URLs in urlmason's templates, the syntax of URI Templates, [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570):

```
https://example.com/{owner}/feed?tag={tag}
{scheme}://{host}{/base*}/forum{/path*}/feed.xml
https://example.com/{owner}{/tail*}
```

urlmason's README covers what each placeholder takes, how a value is encoded and how a URL is read back.
