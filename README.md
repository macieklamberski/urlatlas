# Feedintel

[![codecov](https://codecov.io/gh/macieklamberski/feedintel/branch/main/graph/badge.svg)](https://codecov.io/gh/macieklamberski/feedintel)
[![npm version](https://img.shields.io/npm/v/feedintel.svg)](https://www.npmjs.com/package/feedintel)
[![license](https://img.shields.io/npm/l/feedintel.svg)](https://github.com/macieklamberski/feedintel/blob/main/LICENSE)

Per-platform feed URL knowledge: the feeds a platform serves, the spellings that are one feed, and how to read its URLs.

## Installation

```bash
npm install feedintel
```

## URL patterns

A table writes its URLs in the syntax of URI Templates, [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570):

```
https://example.com/{owner}/feed?tag={tag}
{scheme}://{host}{/base*}/forum{/path*}/feed.xml
https://example.com/{owner}{/tail*}
```

- `{name}` is one host label, path segment or query value.
- `{/name*}` is one or more path segments, the slash in front of them included.
- `{/base*}` behind the host is the folder a site sits in, and `{/tail*}` at the end of a path is any segments behind it.
- A query value is written in place, as `?tag={tag}`.

Two things differ from the RFC:

- Values are encoded the way pages link them. A value keeps the percent escapes it already holds, so `caf%C3%A9` is not encoded twice, and a value in a host label is written in lowercase.
- A missing or empty value builds no URL, where the RFC writes nothing in its place. Only `{/base*}` and `{/tail*}` may be empty.

Some forms are refused for now: the `{+x}`, `{#x}`, `{.x}`, `{;x}` and `{&x}` operators, the `{x:3}` prefix, several names in one expression as `{x,y}`, `{/x}` without the `*`, and a passed query, `{?query*}`.

Reading a URL is not part of the RFC, so feedintel has its own rules. A pattern reads a URL in any letter case and with or without its trailing slash, and its query values are read by name, in any order, beside any other parameters.
