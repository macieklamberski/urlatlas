import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['laget.se', 'www.laget.se'], tenants: ['laget.se'] }

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = defineFeedUrls(
  'laget',
  [
    { key: 'news', main: 'https://www.laget.se/{team}/Home/NewsRss' },
    { key: 'news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
  ],
  {
    hosts: { exact: hosts.exact },
    // A team name carries no dot, so a dotted first segment is a file of the site.
    checks: { team: dotlessRegex },
  },
)

export const laget = {
  hosts,
  feeds,
} satisfies Platform
