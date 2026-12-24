import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex } from '../../utils/urls.js'

// Some newer apps answer this path with a plain grey picture, as 2807960 does. Their header sits
// behind a hash the app id does not give, as `/apps/{appId}/{hash}/header.jpg`.
const thumbnails = urlRows([
  {
    key: 'app',
    main: '{scheme}://cdn.akamai.steamstatic.com/steam/apps/{appId}/header.jpg',
    checks: { appId: digitsRegex },
  },
])

export const steam = defineTable(thumbnails)
