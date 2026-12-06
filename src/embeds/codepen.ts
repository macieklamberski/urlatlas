import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The host serves files too, and no slug holds a dot. `preview` is no slug: the token row reads
// first, and its main URL would read `/embed/preview/{id}` as a pen named `preview`.
const checks = {
  id: (value: string) => dotlessRegex.test(value) && value !== 'preview',
}

// The owner is a username, `team/{name}` for a team's pen, and either behind `editor/` for a pen
// of the 2.0 editor. The player serves a pen under any word there. `embed/preview/` is the
// deferred player of the same pen, and the pen's page names it too. A private pen carries its
// token as a segment behind the slug or as `token`, and the share dialog's `key` opens it.
const embeds = urlRows([
  {
    key: 'pen',
    main: 'https://codepen.io{/owner*}/embed/{id}/{token}{?key}',
    aliases: [
      'https://codepen.io{/owner*}/embed/preview/{id}/{token}{?key}',
      'https://codepen.io{/owner*}/pen/{id}/{token}{?key}',
      'https://codepen.io{/owner*}/embed/{id}?token={token}{&key}',
      'https://codepen.io{/owner*}/embed/preview/{id}?token={token}{&key}',
      'https://codepen.io{/owner*}/pen/{id}?token={token}{&key}',
    ],
  },
  {
    key: 'pen',
    main: 'https://codepen.io{/owner*}/embed/{id}{?key}',
    aliases: [
      'https://codepen.io{/owner*}/embed/preview/{id}{?key}',
      'https://codepen.io{/owner*}/pen/{id}{?key}',
    ],
  },
])

// An embed keeps no parameter its rows do not name. A URL the token row refuses goes on to the
// row without one.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFallThrough: true,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const codepen = /* @__PURE__ */ defineTable(embeds, embedOptions)
