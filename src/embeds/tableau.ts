import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The older viz page writes the player's query behind the sheet in its fragment, and no sheet
// name holds a `?`.
const sheetRegex = /^[^?]+$/

const checks = { sheet: sheetRegex }

// The player is `/views/{workbook}/{sheet}` with `:embed=y` and `:showVizHome=no`, as the share
// snippet's loader writes it. Without `:showVizHome=no` the route answers 302 to the viz page,
// `/app/profile/{profile}/viz/{workbook}/{sheet}`, which refuses framing. The retired
// `public.tableausoftware.com` answers 301 to the same view. The older viz page on
// `/profile/{profile}` names the view in its fragment, at most with the player's query behind it.
// The route words answer 404 in capitals and with a trailing slash.
const embeds = pageRows([
  {
    key: 'view',
    main: 'https://public.tableau.com/views/{workbook}/{sheet}?:embed=y&:showVizHome=no',
    aliases: [
      'https://public.tableau.com/views/{workbook}/{sheet}',
      'https://public.tableausoftware.com/views/{workbook}/{sheet}',
      'https://public.tableau.com/app/profile/{profile}/viz/{workbook}/{sheet}',
      'https://public.tableau.com/profile/{profile}#!/vizhome/{workbook}/{sheet}',
      'https://public.tableau.com/profile/{profile}#!/vizhome/{workbook}/{sheet}?{+query}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const tableau = /* @__PURE__ */ defineTable(embeds, embedOptions)
