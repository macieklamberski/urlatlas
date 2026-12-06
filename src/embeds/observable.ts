import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { hexRegex, wordDotOrHyphenRegex } from '../utils/urls.js'

// A notebook is named by its owner and slug, or by its id in hex. `@{version}` behind either pins
// one revision, a number or `latest`, so a slug or a version holds no `@`.
const checks = {
  owner: wordDotOrHyphenRegex,
  notebook: wordDotOrHyphenRegex,
  id: hexRegex,
  version: wordDotOrHyphenRegex,
}

// The frame renders the cells named in `cells`, or in `cell` once per cell. `/embed/` answers 301
// to `old.observablehq.com`, which plays it. The page is the notebook's own, `@{owner}/{notebook}`,
// or `d/{id}` for a notebook named by its id.
const embeds = embedRows([
  {
    key: 'notebook',
    main: 'https://observablehq.com/embed/@{owner}/{notebook}@{version}{?cells,cell}',
    page: 'https://observablehq.com/@{owner}/{notebook}',
  },
  {
    key: 'notebook',
    main: 'https://observablehq.com/embed/@{owner}/{notebook}{?cells,cell}',
    page: 'https://observablehq.com/@{owner}/{notebook}',
  },
  {
    key: 'notebook',
    main: 'https://observablehq.com/embed/{id}@{version}{?cells,cell}',
    page: 'https://observablehq.com/d/{id}',
  },
  {
    key: 'notebook',
    main: 'https://observablehq.com/embed/{id}{?cells,cell}',
    page: 'https://observablehq.com/d/{id}',
  },
])

// A frame keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const observable = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
