import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['www.blogger.com', 'blogger.com', 'beta.blogger.com'] }

// Blogger serves every feed of a blog under the blog's id on www.blogger.com. The id names no
// blog host, so these feeds are no alias of a blogspot.com one.
const feeds = defineFeedUrls('blogger', [
  {
    key: 'feed',
    main: 'https://www.blogger.com/feeds/{path*}',
    aliases: ['https://beta.blogger.com/feeds/{path*}'],
  },
])

const sites = defineUrls([
  { key: 'site', main: 'https://www.blogger.com', aliases: ['https://beta.blogger.com'] },
])

export const blogger = {
  hosts,
  feeds,
  sites,
} satisfies Platform
