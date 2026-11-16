import type { PlatformFeedTable } from './feeds.js'

export type FeedFormat = 'rss' | 'atom' | 'rdf' | 'json'

export type FeedHint = {
  key: string
  format?: FeedFormat
}

export type FeedEntry = {
  uri: string | Array<string>
  hint: FeedHint
}

export type Platform = {
  hosts?: Array<string | RegExp>
  tenantDomains?: Array<string | RegExp>
  // A table takes only its own keys, so only a table of no keys stands for every table.
  feeds: PlatformFeedTable<never>
  getFeedHint?: PlatformFeedTable['getFeedHint']
}
