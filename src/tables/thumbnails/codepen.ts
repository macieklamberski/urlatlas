import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { alphanumericRegex } from '../../utils/urls.js'

// The owner is one name, the user's or the team's, where the embeds table reads a list. An embed
// with no author takes `anon`. A pen of the newer editor, whose id is a UUID, has no render.
const thumbnails = urlRows([
  {
    key: 'pen',
    main: '{scheme}://shots.codepen.io/{owner}/pen/{id}-512.jpg',
    checks: { id: alphanumericRegex },
  },
])

export const codepen = defineTable(thumbnails)
