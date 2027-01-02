import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// The parts of a site with a feed of their own. Its articles, which the software calls `content`,
// sit under the name of their category at the root, so they read as the site.
export const sectionRegex = /^(?:blogs|board|catalog|comments|forum|maps)$/

const checks = { section: sectionRegex, adId: digitsRegex }

// The feed of a category, a blog or a catalog section names it by a number that only the markup of
// its page holds, so the page reads as its section.
const pages = urlRows([
  {
    key: 'ad',
    main: '{scheme}://{host}/board/read{adId}.html',
    aliases: ['{scheme}://{host}/rss/comments/boarditem-{adId}/feed.rss'],
  },
  {
    key: 'section',
    main: '{scheme}://{host}/{section}',
    aliases: [
      '{scheme}://{host}/rss/{section}/all/feed.rss',
      '{scheme}://{host}/rss/{section}/{categoryId}/feed.rss',
    ],
  },
  { key: 'section', main: '{scheme}://{host}/{section}{/tail*}' },
  {
    key: 'site',
    main: '{scheme}://{host}',
    aliases: ['{scheme}://{host}/rss/content/all/feed.rss'],
  },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const instantCms1 = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
