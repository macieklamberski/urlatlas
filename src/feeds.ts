export { defaultFeeds } from './defaults.js'
export * from './feedTables.js'
export type {
  AnyFeedUrlTable as FeedUrlTable,
  FeedBuildOptions,
  FeedEntry,
  FeedFormat,
  FeedHint,
  FeedSpellings,
} from './types.js'
export { getMainFeedUrlOfTables as getMainFeedUrl } from './utils/feeds.js'
