export type { UrlReadOptions } from 'urlmason'
export { defaultPlatforms } from './defaults.js'
export { isFlickrNsid } from './platforms/flickr.js'
export { isYoutubeFeedPlaylistId } from './platforms/youtube.js'
export * from './platforms.js'
export type {
  FeedEntry,
  FeedFormat,
  FeedHint,
  FeedUrlRow,
  FeedUrlTable,
  Platform,
  PlatformTableOptions,
} from './types.js'
export { defineFeedUrls, getMainFeedUrl, getMainSiteUrl } from './utils/feeds.js'
export { definePageUrls } from './utils/pages.js'
export { definePlatform } from './utils/platforms.js'
