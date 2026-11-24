import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Wix Studio serves its free sites the same way, under a path on `{account}.wixstudio.com`.
const hosts = { tenants: ['wixsite.com', 'wixstudio.com'] }

// Wix answers a free site's feed under any one segment after the site path, such as a language.
const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/{site}/blog-feed.xml',
    aliases: ['{scheme}://{host}/{site}/{section}/blog-feed.xml'],
  },
  // A site on its own domain is known only by its markers, so its feed is built but not claimed.
  { key: 'blog', main: '{scheme}://{host}/blog-feed.xml', isBuildOnly: true },
])

// A free site lives under a path on its account host, whose root answers 404.
const pages = pageRows([
  { key: 'freeSite', main: '{scheme}://{host}/{site}{/tail*}' },
  // Every site loads its scripts from static.parastorage.com, on a custom domain too.
  { key: 'asset', main: '{scheme}://static.parastorage.com{/tail*}' },
])

export const wix = {
  hosts,
  feeds: defineFeedUrls('wix', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts, isWwwTenantPrefix: true }),
} satisfies Platform
