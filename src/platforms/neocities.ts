import { definePlatformFeeds } from '../feeds.js'

const domains = ['neocities.org']
const hosts = ['neocities.org', 'www.neocities.org']

const feeds = definePlatformFeeds([
  { key: 'neocities:updates', template: 'https://neocities.org/site/{username}.rss' },
])

export const neocities = {
  domains,
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
}
