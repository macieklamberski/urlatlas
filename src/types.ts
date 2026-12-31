import type {
  UrlBuildOptions,
  UrlHosts,
  UrlMainOptions,
  UrlMatch,
  UrlRawValues,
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
  uri: string
  hint: FeedHint
}

// An entry with every spelling a row builds, one spelling as a string.
export type FeedSpellings = Omit<FeedEntry, 'uri'> & {
  uri: string | Array<string>
}

export type FeedUrlRow<Key extends string = string> = UrlRow<Key> & {
  format?: FeedFormat
}

// A page or profile: its main spelling, and the spellings it reads and never builds.
export type EmbedLinkRow = {
  main: string
  aliases?: Array<string>
}

// An embed row, with the template of its item's page beside its player, and the template of the
// author's profile its item links. A wrapper row names in `unwrap` the query parameter of its own
// templates that holds the item's URL, and in `unwrapBase` the URL a relative one resolves against.
// A row names in `carriedUrl` the value that is a URL the player loads, which no row reads.
export type EmbedUrlRow<Key extends string = string> = UrlRow<Key> & {
  page?: EmbedLinkRow
  profile?: EmbedLinkRow
  unwrap?: string
  unwrapBase?: string
  carriedUrl?: string
}

// The values a page needs that the player URL lacks, which a consumer reads off the markup around
// the player, as the owner of a Flickr album.
export type EmbedPageOptions = UrlReadOptions & {
  values?: UrlValues
}

// The rows a read returns. A wrapper row reads the item inside it, so its match is the item's row,
// with the item's values, and the wrapper's templates make none of them optional.
export type EmbedItemRow<Row> = Exclude<Row, { unwrap: string }>

// An embeds table, which also builds the page of the item a player URL plays, reads that page
// apart from its players and reads the author's profile an item links.
export type EmbedUrlTable<Key extends string = string, Row = EmbedUrlRow<Key>> = Omit<
  UrlTable<Key, Row>,
  'readUrl'
> & {
  readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, EmbedItemRow<Row>> | undefined
  getPageUrl: (url: string, options?: EmbedPageOptions) => string | undefined
  // The page of a key and its values, as `getPageUrl` gives it for the player they build. A key
  // whose rows all name one page is built with no player, so it can use a value no player carries.
  buildPageUrl: (key: Key, values?: UrlValues) => string | undefined
  // The page of an item with the values it gives, which a consumer completes to build a player.
  readPageUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, UrlRow<Key>> | undefined
  readProfileUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, UrlRow<Key>> | undefined
}

// The options of a feed table or a page table.
export type PlatformTableOptions = UrlTableOptions

// The values a build fills its template with, and the format and variant that pick its row when
// one key has several.
export type FeedBuildOptions = {
  values?: UrlValues
  // Each value as a read wrote it, from its match, so a build keeps a raw `+` as the URL wrote it.
  rawValues?: UrlRawValues
  format?: FeedFormat
  variant?: string
}

export type FeedUrlTable<Key extends string = string, Row = FeedUrlRow<Key>> = {
  // The platform's name, the part of a hint key before the colon.
  platform: string
  rows: Array<Row>
  getFeedUrl: (key: Key, options?: FeedBuildOptions) => string | undefined
  getFeedEntry: (key: Key, options?: FeedBuildOptions) => FeedEntry | undefined
  getFeedSpellings: (key: Key, options?: FeedBuildOptions) => FeedSpellings | undefined
  getFeedHint: (url: string, options?: UrlReadOptions) => FeedHint | undefined
  getMainFeedUrl: (url: string, options?: UrlMainOptions) => string | undefined
  readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, Row> | undefined
  // Whether a URL is on a host the table's rows or hosts name, by the host matching of its reads.
  isOwnHost: (url: string) => boolean
  forSite: (
    url: string,
  ) => Pick<FeedUrlTable<Key, Row>, 'getFeedUrl' | 'getFeedEntry' | 'getFeedSpellings'> | undefined
}

// A row of an icons table, keyed by the entity it pictures, as `user`, `channel` or `subreddit`.
export type IconUrlRow<Key extends string = string> = UrlRow<Key> & {
  // RFC 6901 JSON Pointers to the image field of a JSON URL's response, tried in order.
  pointers?: Array<string>
  // The value of an image row that the pointed field fills, where the field holds no URL.
  value?: string
  // The generic image of an entity with none set: a read returns it, so a caller refuses it, and a
  // build skips it.
  isPlaceholder?: boolean
}

// A built icon URL with the pointers and value of the row that built it.
export type IconEntry<Key extends string = string> = {
  uri: string
  key: Key
  pointers?: Array<string>
  value?: string
}

export type IconUrlTable<Key extends string = string, Row = IconUrlRow<Key>> = Omit<
  UrlTable<Key, Row>,
  'forSite'
> & {
  // The URL the first row of the key builds, a placeholder row skipped, with that row's fields.
  getIconEntry: (
    key: Key,
    values?: UrlValues,
    options?: UrlBuildOptions<Row>,
  ) => IconEntry<Key> | undefined
  forSite: (
    url: string,
  ) => Pick<IconUrlTable<Key, Row>, 'buildUrl' | 'buildUrls' | 'getIconEntry'> | undefined
}

// The role of a favicon row: an image URL, a JSON URL that holds the image, a generic image to
// refuse, or the cover art of one item, as a track's, which is no icon of its account.
export type FaviconKey = 'icon' | 'api' | 'placeholder' | 'artwork'

export type FaviconUrlRow<Key extends FaviconKey = FaviconKey> = UrlRow<Key> & {
  // RFC 6901 JSON Pointers to the image field of an `api` row's response, tried in order.
  pointers?: Array<string>
  // The value of an `icon` row that the pointed field fills, where the field holds no URL.
  value?: string
}

// The values a build fills its template with, and the variant that picks its row when two rows
// take the same values.
export type FaviconBuildOptions = {
  values?: UrlValues
  // Each value as a read wrote it, from its match, so a build keeps a raw `+` as the URL wrote it.
  rawValues?: UrlRawValues
  variant?: string
}

export type FaviconEntry = {
  uri: string
  key: FaviconKey
  pointers?: Array<string>
  value?: string
}

// An entry with every spelling a row builds, one spelling as a string.
export type FaviconSpellings = Omit<FaviconEntry, 'uri'> & {
  uri: string | Array<string>
}

export type FaviconUrlTable<Key extends FaviconKey = FaviconKey, Row = FaviconUrlRow<Key>> = {
  platform: string
  rows: Array<Row>
  getFaviconUrl: (key: Key, options?: FaviconBuildOptions) => string | undefined
  getFaviconEntry: (key: Key, options?: FaviconBuildOptions) => FaviconEntry | undefined
  getFaviconSpellings: (key: Key, options?: FaviconBuildOptions) => FaviconSpellings | undefined
  // An image URL an `icon` row reads, written as that row's main URL.
  getMainFaviconUrl: (url: string, options?: UrlMainOptions) => string | undefined
  // A table with no hosts, as a self-hosted platform's, reads its `{host}` rows only with
  // `{ isAnyHost: true }`, so a placeholder check on BookWyrm, Pixelfed or PeerTube passes it.
  readUrl: (url: string, options?: UrlReadOptions) => UrlMatch<Key, Row> | undefined
  isOwnHost: (url: string) => boolean
  forSite: (
    url: string,
  ) =>
    | Pick<FaviconUrlTable<Key, Row>, 'getFaviconUrl' | 'getFaviconEntry' | 'getFaviconSpellings'>
    | undefined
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
  // The closed sets of values the platform publishes, by placeholder name, as Lemmy's sorts. A
  // check still reads any value of the right shape, so a value the platform adds later reads too.
  values?: Record<string, ReadonlyArray<string>>
  // The pages a feed of one user or project names as its site in place of the page it follows, as
  // the platform's front page or its company's blog. Each is listed once, so compare them without
  // the scheme and `www`.
  placeholderSites?: ReadonlyArray<string>
}

// Any favicon table. A table takes only its own keys, so only a table of no keys stands for every
// table, and what a table reads comes back under any key.
export type AnyFaviconUrlTable = Omit<FaviconUrlTable<never>, 'rows' | 'readUrl'> & {
  rows: Array<FaviconUrlRow>
  readUrl: (
    url: string,
    options?: UrlReadOptions,
  ) => UrlMatch<FaviconKey, FaviconUrlRow> | undefined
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
