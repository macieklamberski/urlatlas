import { definePlatformFeeds } from '../feeds.js'

const hosts = ['player.soundon.fm']

const feeds = definePlatformFeeds([
  { key: 'soundon:podcast', template: 'https://feeds.soundon.fm/podcasts/{podcastId}.xml' },
])

export const soundon = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
}
