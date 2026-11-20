import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['tumblr.com', 'www.tumblr.com'], tenants: ['tumblr.com'] }

// `?format=rss` holds the posts as the theme renders them, `/podcast` the audio posts. Both
// answer a plain request with a browser check. `/podcast/rss` is a spelling of the podcast.
const feeds = defineFeedUrls(
  'tumblr',
  [
    { key: 'tag', main: '{scheme}://{host}/tagged/{tag}/rss' },
    { key: 'posts', main: '{scheme}://{host}/rss' },
    { key: 'theme-posts', main: '{scheme}://{host}/?format=rss' },
    {
      key: 'podcast',
      main: '{scheme}://{host}/podcast',
      aliases: ['{scheme}://{host}/podcast/rss'],
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const tumblr = {
  hosts,
  feeds,
} satisfies Platform
