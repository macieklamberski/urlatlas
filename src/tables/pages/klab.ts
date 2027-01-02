import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['klab.lv'] }

// The site answers on http alone.
const pages = urlRows([
  {
    key: 'journal',
    main: 'http://klab.lv/users/{username}/',
    aliases: [
      'http://klab.lv/users/{username}{/tail*}',
      'http://klab.lv/~{username}{/tail*}',
      'http://klab.lv/userinfo.bml?user={username}',
    ],
  },
  {
    key: 'community',
    main: 'http://klab.lv/community/{community}/',
    aliases: ['http://klab.lv/community/{community}{/tail*}'],
  },
  {
    key: 'latest',
    main: 'http://klab.lv/stats/latest.bml',
    aliases: ['http://klab.lv/stats/latest-rss.bml'],
  },
])

export const klab = definePageUrls(pages, {
  hosts,
  lenient: { valueCase: ['username', 'community'], trailingSlash: true },
})
