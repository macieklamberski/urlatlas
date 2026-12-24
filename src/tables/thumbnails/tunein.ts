import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// Only a station, `s`, and a program, `p`, have a logo: a topic's answers 403.
const logoGuideIdRegex = /^[ps]\d+$/

const thumbnails = urlRows([
  {
    key: 'player',
    main: '{scheme}://cdn-radiotime-logos.tunein.com/{guideId}d.png',
    checks: { guideId: logoGuideIdRegex },
  },
])

export const tunein = defineTable(thumbnails)
