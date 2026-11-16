import { definePlatformFeeds } from '../feeds.js'

const hosts = ['observablehq.com', 'www.observablehq.com']

const feeds = definePlatformFeeds([
  { key: 'observable:recent', template: 'https://api.observablehq.com/documents/public.rss' },
  { key: 'observable:trending', template: 'https://api.observablehq.com/documents/trending.rss' },
  {
    key: 'observable:collection',
    template: 'https://api.observablehq.com/collection/@{owner}/{collection}.rss',
  },
  { key: 'observable:notebooks', template: 'https://api.observablehq.com/documents/@{owner}.rss' },
])

export const observable = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
}
