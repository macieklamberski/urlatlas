import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A route and a trip serve a static render beside their page, and an event serves none. A private
// one answers 403 without its token.
const thumbnails = urlRows([
  { key: 'route', main: '{scheme}://ridewithgps.com/routes/{id}/thumb.png' },
  { key: 'trip', main: '{scheme}://ridewithgps.com/trips/{id}/thumb.png' },
])

export const ridewithgps = defineTable(thumbnails)
