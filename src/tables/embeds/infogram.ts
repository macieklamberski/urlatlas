import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The current editor issues a chart id under `_/`, older ones a slug or a uuid. The embed answers
// 301 from no query to `?src=embed`, and 404 with a trailing slash. `live` marks a chart that
// follows its live data source. The retired `infogr.am` serves the same charts: `e.infogr.am`
// plays them, and `infogr.am/{id}` answers 301 to the chart's page on `infogram.com`. An id does
// not say which editor issued it, so a build writes `_/` unless it selects the `legacy` variant.
const embeds = embedRows([
  {
    key: 'chart',
    variant: 'current',
    main: 'https://e.infogram.com/_/{id}?src=embed{&live}',
    aliases: ['https://e.infogram.com/_/{id}{?live}'],
    page: { main: 'https://infogram.com/_/{id}' },
  },
  {
    key: 'chart',
    variant: 'legacy',
    main: 'https://e.infogram.com/{id}?src=embed{&live}',
    aliases: [
      'https://e.infogram.com/{id}{?live}',
      'https://e.infogr.am/{id}{?live}',
      'https://infogr.am/{id}{?live}',
    ],
    page: { main: 'https://infogram.com/{id}' },
  },
])

const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
}

export const infogram = defineEmbedUrls(embeds, embedOptions)
