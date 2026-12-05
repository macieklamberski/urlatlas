import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The viewer host serves a book's files under its account, so a book holds no dot.
const checks = { book: dotlessRegex }

// The viewer answers 302 from a book without its trailing slash, and plays over `http` too. It
// reads the page it opens on from `#p=`, the fragment the share dialog writes.
const embeds = pageRows([
  {
    key: 'book',
    main: 'https://online.fliphtml5.com/{account}/{book}/#p={page}',
  },
  {
    key: 'book',
    main: 'https://online.fliphtml5.com/{account}/{book}/',
  },
])

// A player keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { trailingSlash: true },
}

export const fliphtml5 = /* @__PURE__ */ defineTable(embeds, embedOptions)
