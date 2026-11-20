import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { getBrandDomainRegex } from '../utils/urls.js'

// uCoz's own `ucoz.*` domains. A site on uCoz's free domains, such as at.ua or narod.ru, or on its
// own domain is known only by its marker, so its feeds are built but not claimed.
const hosts = { tenants: [getBrandDomainRegex('ucoz')] }

const modules = ['blog', 'board', 'dir', 'forum', 'load', 'news', 'photo', 'publ', 'stuff'] as const

// A forum section id is a number from 1 up: section 0 is the forum index.
const sectionIdRegex = /^[1-9]\d*$/

const feeds = defineFeedUrls(
  'ucoz',
  [
    ...modules
      .filter((module) => module !== 'forum')
      .map((module) => ({
        key: module,
        main: `{scheme}://{host}/${module}/rss`,
      })),
    {
      key: 'forum',
      main: '{scheme}://{host}/forum/rss',
      // uCoz serves the forum feed as section 0 too.
      aliases: ['{scheme}://{host}/forum/0-0-0-37'],
    },
    { key: 'forum-section', main: '{scheme}://{host}/forum/{sectionId}-0-0-37' },
  ],
  {
    hosts,
    isWwwTenantPrefix: true,
    checks: { sectionId: sectionIdRegex },
  },
)

export const ucoz = {
  hosts,
  feeds,
} satisfies Platform
