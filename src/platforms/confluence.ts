import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built and never
// claimed. The dashboard links its feed with an empty `spaces`, which answers no items, and
// `conf_all` names every space. The dashboard writes its query as a form. A space key keeps `~`.
const feeds = definePlatformFeeds([
  { key: 'confluence:space', template: '{root}/plugins/servlet/streams?key={spaceKey}' },
  { key: 'confluence:site', template: '{root}/plugins/servlet/streams' },
  {
    key: 'confluence:dashboard',
    template:
      '{root}/spaces/createrssfeed.action?types=page&types=blogpost&types=comment&spaces=conf_all&sort=modified&title=Dashboard+RSS+Feed&maxResults=15&publicFeed=true&rssType=rss2',
    format: 'rss',
    queryEncoding: 'form',
  },
  {
    key: 'confluence:dashboard',
    template:
      '{root}/spaces/createrssfeed.action?types=page&types=blogpost&types=comment&spaces=conf_all&sort=modified&title=Dashboard+RSS+Feed&maxResults=15&publicFeed=true&rssType=atom',
    format: 'atom',
    queryEncoding: 'form',
  },
])

export const confluence = {
  feeds,
} satisfies Platform
