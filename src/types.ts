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

// The values a build fills its template with, and the format and variant that pick its row when
// one key has several.
export type FeedBuildOptions = {
  values?: UrlValues
  format?: FeedFormat
  variant?: string
}

export type FeedUrlTable<Key extends string = string, Row = FeedUrlRow<Key>> = {
  // The platform's name, the part of a hint key before the colon.
  platform: string
  rows: Array<Row>
  getFeedUrl: (key: Key, options?: FeedBuildOptions) => string | undefined
  getFeedEntry: (key: Key, options?: FeedBuildOptions) => FeedEntry | undefined
  getFeedSpellings: (key: Key, options?: FeedBuildOptions) => FeedEntry | undefined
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

// The tables of a platform, as its file writes them. A table takes only its own keys, so only a
// table of no keys stands for every table, and what a table reads comes back under any key.
export type PlatformBase = {
  hosts?: UrlHosts
  feeds: Omit<FeedUrlTable<never>, 'rows' | 'readUrl'> & {
    rows: Array<FeedUrlRow>
    readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<string, FeedUrlRow> | undefined
  }
  // The sites of the platform, each row an origin and the rest of a URL behind it, for the host
  // and scheme facts that hold on every page and not only on a feed.
  sites?: AnyUrlTable
  // The page URLs of the platform, a table with no rows until the platform gets its page rows.
  pages: AnyUrlTable
  // The player URLs of the platform's embed code, each row one kind of player.
  embeds?: AnyUrlTable
}

type AnyUrlTable = Omit<UrlTable<never, UrlRow>, 'rows' | 'readUrl'> & {
  rows: Array<UrlRow>
  readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<string, UrlRow> | undefined
}

// A platform, its tables and the host check `definePlatform` adds. With no argument, any platform.
export type Platform<Base extends PlatformBase = PlatformBase> = Base & {
  // Whether a URL is on a host the platform's feed or page table takes.
  isOwnHost: (url: string) => boolean
}
