import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The host serves files too, and no sandbox slug holds a dot.
const checks = { id: dotlessRegex }

// `/embed/{id}` is the player of a sandbox, and `/s/{id}` its page. A DevBox-era sandbox or devbox
// plays on its page `/p/{kind}/{id}` with `embed=1`, which its `/embed/{id}` answers 307 onto. The
// player answers 301 from www and serves a trailing slash. `module` and `file` name the file the
// editor opens on.
const embeds = pageRows([
  {
    key: 'project',
    main: 'https://codesandbox.io/p/{kind}/{id}?embed=1{&file}',
    aliases: ['https://codesandbox.io/p/{kind}/{id}{?file}'],
  },
  {
    key: 'sandbox',
    main: 'https://codesandbox.io/embed/{id}{?module}',
    aliases: ['https://codesandbox.io/s/{id}{?module}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const codesandbox = /* @__PURE__ */ defineTable(embeds, embedOptions)
