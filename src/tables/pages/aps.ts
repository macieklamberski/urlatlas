import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['journals.aps.org', 'feeds.aps.org'] }

// The journals of the site, each under its own code, beside pages such as `/about`.
const journalRegex =
  /^(?:apsos|pr[a-e]|prab|prapplied|prfluids|prl|prmaterials|prper|prresearch|prx|prxenergy|prxintelligence|prxlife|prxquantum|rmp)$/

const pages = urlRows([
  {
    key: 'journal',
    main: '{scheme}://journals.aps.org/{journal}/',
    aliases: [
      '{scheme}://journals.aps.org/{journal}{/tail*}',
      '{scheme}://feeds.aps.org/rss/recent/{journal}suggestions.xml',
      '{scheme}://feeds.aps.org/rss/recent/{journal}.xml',
      '{scheme}://feeds.aps.org/rss/accepted/{journal}.xml',
      '{scheme}://feeds.aps.org/rss/{journal}suggestions.xml',
    ],
    checks: { journal: journalRegex },
  },
  // The feeds of two journals keep their former codes, whose own pages answer 404.
  {
    key: 'journal',
    main: '{scheme}://journals.aps.org/prab/',
    aliases: [
      '{scheme}://feeds.aps.org/rss/recent/prstab.xml',
      '{scheme}://feeds.aps.org/rss/accepted/prstab.xml',
      '{scheme}://feeds.aps.org/rss/prstabsuggestions.xml',
    ],
  },
  {
    key: 'journal',
    main: '{scheme}://journals.aps.org/prper/',
    aliases: [
      '{scheme}://feeds.aps.org/rss/recent/prstper.xml',
      '{scheme}://feeds.aps.org/rss/accepted/prstper.xml',
      '{scheme}://feeds.aps.org/rss/prstpersuggestions.xml',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://journals.aps.org',
    aliases: [
      '{scheme}://journals.aps.org/feeds',
      '{scheme}://feeds.aps.org/rss/allsuggestions.xml',
      '{scheme}://feeds.aps.org/rss/tocsec/{section}.xml',
    ],
  },
])

export const aps = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
