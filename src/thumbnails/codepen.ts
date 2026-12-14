import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { alphanumericRegex } from '../utils/urls.js'

// The id alone selects the render, so an embed with no author takes `anon`. A pen of the newer
// editor, whose id is a UUID, has no render.
const thumbnails = urlRows([
  {
    key: 'pen',
    main: 'https://shots.codepen.io/{owner}/pen/{id}-512.jpg',
    checks: { id: alphanumericRegex },
  },
])

export const codepen = defineTable(thumbnails)
