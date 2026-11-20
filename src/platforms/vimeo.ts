import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['vimeo.com', 'www.vimeo.com'] }

const feeds = defineFeedUrls('vimeo', [
  { key: 'channel', main: 'https://vimeo.com/channels/{channel}/videos/rss' },
  { key: 'group', main: 'https://vimeo.com/groups/{group}/videos/rss' },
  { key: 'album', main: 'https://vimeo.com/album/{albumId}/rss' },
  { key: 'likes', main: 'https://vimeo.com/{username}/likes/rss' },
  {
    key: 'videos',
    main: 'https://vimeo.com/{username}/videos/rss',
    aliases: ['https://vimeo.com/{username}/videos/all/rss'],
  },
])

export const vimeo = {
  hosts,
  feeds,
} satisfies Platform
