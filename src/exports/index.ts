export { defaultPlatforms } from '../defaults.js'
export * from '../platforms.js'
export { isFlickrNsid } from '../tables/pages/flickr.js'
export type {
  EmbedPageOptions,
  EmbedUrlTable,
  FaviconBuildOptions,
  FaviconEntry,
  FaviconKey,
  FaviconSpellings,
  FaviconUrlTable,
  FeedBuildOptions,
  FeedEntry,
  FeedFormat,
  FeedHint,
  FeedSpellings,
  FeedUrlTable,
  IconEntry,
  IconUrlTable,
  Platform,
} from '../types.js'
export { getMainFaviconUrl } from '../utils/favicons.js'
export { getMainFeedUrl, getMainSiteUrl } from '../utils/feeds.js'
