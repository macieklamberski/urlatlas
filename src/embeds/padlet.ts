import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

// A board id is letters and digits, which ends it at the last hyphen of a board page's slug and
// refuses an upload the host serves under the same routes, as `photo.jpg`.
const checks = { boardId: alphanumericRegex }

// Padlet's share code frames a board on `/embed/{id}`. The older preview form renders the same
// board, and the board page, which refuses framing, names it behind its slug's last hyphen.
const embeds = pageRows([
  {
    key: 'board',
    main: 'https://padlet.com/embed/{boardId}',
    aliases: [
      'https://padlet.com/padlets/{boardId}/embeds/preview_embed',
      'https://padlet.com/{user}/{slug}-{boardId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
}

export const padlet = /* @__PURE__ */ defineTable(embeds, embedOptions)
