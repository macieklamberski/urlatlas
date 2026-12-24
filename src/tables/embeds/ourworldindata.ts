import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A chart's image and data sit beside its page as `{slug}.png`, `.svg` and `.csv`, and no slug
// holds a dot.
const checks = { slug: dotlessRegex }

// The embed dialog frames the chart's or the explorer's own page. The route words answer in
// lowercase only, `/GRAPHER/` with 404, a trailing slash and www with 301. An explorer the site
// moved to a chart answers 301 or 302 to a chart slug it picks, so the explorer row keeps its own.
const embeds = embedRows([
  { key: 'chart', main: 'https://ourworldindata.org/grapher/{slug}{?query*}' },
  { key: 'explorer', main: 'https://ourworldindata.org/explorers/{slug}{?query*}' },
])

// A chart and an explorer pick their view from the whole query, and an explorer names its own
// controls there, as `Metric` or `Interval`, so an embed keeps every parameter. It keeps no
// fragment.
const embedOptions = {
  checks,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const ourworldindata = defineEmbedUrls(embeds, embedOptions)
