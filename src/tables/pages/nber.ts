import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.nber.org', 'nber.org', 'back.nber.org'] }

// A program's feed names it by a code its page never shows, so it reads as the list of papers.
const pages = urlRows([
  {
    key: 'program',
    main: '{scheme}://www.nber.org/programs-projects/programs-working-groups/{program}',
  },
  {
    key: 'papers',
    main: '{scheme}://www.nber.org/papers',
    aliases: [
      '{scheme}://www.nber.org/rss/new.xml',
      '{scheme}://back.nber.org/rss/new.xml',
      '{scheme}://www.nber.org/rss/new{program}.xml',
      '{scheme}://back.nber.org/rss/new{program}.xml',
    ],
  },
])

export const nber = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })
