import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const thumbnails = urlRows([
  {
    key: 'app',
    main: '{scheme}://cdn.akamai.steamstatic.com/steam/apps/{appId}/header.jpg',
    checks: { appId: digitsRegex },
  },
])

export const steam = defineTable(thumbnails)
