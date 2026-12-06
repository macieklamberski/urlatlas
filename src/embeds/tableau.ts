import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { questionlessRegex } from '../utils/urls.js'

// The older viz page writes the player's query behind the sheet in its fragment, and no sheet
// name holds a `?`.
const checks = { sheet: questionlessRegex }

// The player is `/views/{workbook}/{sheet}` with `:embed=y` and `:showVizHome=no`, as the share
// snippet's loader writes it. Without `:showVizHome=no` the route answers 302 to the viz page,
// `/app/profile/{profile}/viz/{workbook}/{sheet}`, which refuses framing. The retired
// `public.tableausoftware.com` answers 301 to the same view. The older viz page on
// `/profile/{profile}` names the view in its fragment, at most with the player's query behind it.
// A snapshot image is `/static/images/{first two letters}/{workbook}/{sheet}/{file}`, and the
// retired image hosts answer 301 to `public.tableau.com`. The route words answer 404 in capitals
// and with a trailing slash.
const embeds = embedRows([
  {
    key: 'view',
    main: 'https://public.tableau.com/views/{workbook}/{sheet}?:embed=y&:showVizHome=no',
    aliases: [
      'https://public.tableausoftware.com/views/{workbook}/{sheet}',
      'https://public.tableau.com/app/profile/{profile}/viz/{workbook}/{sheet}',
      'https://public.tableau.com/profile/{profile}#!/vizhome/{workbook}/{sheet}',
      'https://public.tableau.com/profile/{profile}#!/vizhome/{workbook}/{sheet}?{+query}',
      'https://public.tableau.com/static/images/{prefix}/{workbook}/{sheet}/{file}',
      'https://public.tableausoftware.com/static/images/{prefix}/{workbook}/{sheet}/{file}',
      'https://publicrevizit.tableausoftware.com/static/images/{prefix}/{workbook}/{sheet}/{file}',
    ],
    page: 'https://public.tableau.com/views/{workbook}/{sheet}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const tableau = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
