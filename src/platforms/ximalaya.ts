import { definePlatformFeeds } from '../feeds.js'

const hosts = ['www.ximalaya.com', 'ximalaya.com']

const feeds = definePlatformFeeds([
  { key: 'ximalaya:album', template: 'https://www.ximalaya.com/album/{albumId}.xml' },
])

export const ximalaya = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
}
