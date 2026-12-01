import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// Misskey is self-hosted and known only by its page marker, so nothing in a feed URL names it and
// the table only builds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/@{username}.atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/@{username}.rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/@{username}.json', format: 'json' },
])

// A feed URL, as `/@alice.atom`, names its profile too. A remote handle, `@user@host.tld`, holds
// dots, so only the feed suffixes are cut.
const pages = pageRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/@{username}.atom{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}.rss{/tail*}',
      '{scheme}://{host}/@{username}.json{/tail*}',
    ],
  },
  { key: 'profile', main: '{scheme}://{host}/@{username}{/tail*}' },
])

export const misskeyFeeds = defineFeedUrls('misskey', feeds)

export const misskeyPages = definePageUrls(pages)

export const misskey = definePlatform({
  feeds: misskeyFeeds,
  pages: misskeyPages,
})
