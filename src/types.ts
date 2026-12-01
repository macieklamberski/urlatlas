import type {
  UrlHosts,
  UrlMatch,
  UrlReadOptions,
  UrlRow,
  UrlTable,
  UrlTableOptions,
  UrlValues,
} from 'urlmason'

export type FeedFormat = 'rss' | 'atom' | 'rdf' | 'json'

export type FeedHint = {
  key: string
  format?: FeedFormat
}

export type FeedEntry = {
  uri: string | Array<string>
  hint: FeedHint
}

export type FeedUrlRow<Key extends string = string> = UrlRow<Key> & {
  format?: FeedFormat
}

// The options of a feed table or a page table.
export type PlatformTableOptions = UrlTableOptions

export type FeedUrlTable<Key extends string = string, Row = FeedUrlRow<Key>> = {
  // The platform's name, the part of a hint key before the colon.
  platform: string
  rows: Array<Row>
  getFeedUrl: (
    key: Key,
    values?: UrlValues,
    format?: FeedFormat,
    variant?: string,
  ) => string | undefined
  getFeedEntry: (
    key: Key,
    values?: UrlValues,
    format?: FeedFormat,
    variant?: string,
  ) => FeedEntry | undefined
  getFeedSpellings: (
    key: Key,
    values?: UrlValues,
    format?: FeedFormat,
    variant?: string,
  ) => FeedEntry | undefined
  getFeedHint: (url: string) => FeedHint | undefined
  getMainFeedUrl: (url: string) => string | undefined
  // A feed on a host no row names gets no hint and no main URL: only `readUrl` takes the options.
  readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, Row> | undefined
  // Whether a URL is on a host the table's rows or hosts name, by the host matching of its reads.
  isOwnHost: (url: string) => boolean
  forSite: (
    url: string,
  ) => Pick<FeedUrlTable<Key, Row>, 'getFeedUrl' | 'getFeedEntry' | 'getFeedSpellings'> | undefined
}

// The tables of a platform, as its file writes them. `definePlatform` turns them into a platform.
export type PlatformTables = {
  hosts?: UrlHosts
  // A table takes only its own keys, so only a table of no keys stands for every table. What a
  // table reads comes back under any key.
  feeds: Omit<FeedUrlTable<never>, 'rows' | 'readUrl'> & {
    rows: Array<FeedUrlRow>
    readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<string, FeedUrlRow> | undefined
  }
  // The sites of the platform, each row an origin and the rest of a URL behind it, for the host
  // and scheme facts that hold on every page and not only on a feed.
  sites?: Pick<UrlTable<string, UrlRow>, 'getMainUrl'>
  // The page URLs of the platform, a table with no rows until the platform gets its page rows.
  pages: Pick<UrlTable<string, UrlRow>, 'readUrl' | 'isOwnHost'>
  // The player URLs of the platform's embed code, each row one kind of player. A table takes only
  // its own keys, so only a table of no keys stands for every table.
  players?: Pick<UrlTable<never, UrlRow>, 'buildUrl' | 'getMainUrl'> & {
    readUrl: (url: string) => UrlMatch<string, UrlRow> | undefined
  }
}

export type Platform = PlatformTables & {
  // Whether a URL is on a host the platform's feed or page table takes.
  isOwnHost: (url: string) => boolean
}
