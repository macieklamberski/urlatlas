import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['bgm.tv', 'bangumi.tv', 'chii.in'] }

const feeds = defineFeedUrls(
  'bangumi',
  [
    { key: 'collections', main: '{scheme}://{host}/feed/user/{username}/interests' },
    { key: 'timeline', main: '{scheme}://{host}/feed/user/{username}/timeline' },
    { key: 'blog', main: '{scheme}://{host}/feed/blog/all' },
  ],
  {
    hosts,
  },
)

export const bangumi = {
  hosts,
  feeds,
} satisfies Platform
