export type FeedFormat = 'rss' | 'atom' | 'rdf' | 'json'

export type FeedHint = {
  key: string
  format?: FeedFormat
}

export type FeedEntry = {
  uri: string | Array<string>
  hint: FeedHint
}

export type PlatformFeedTemplate<Key extends string = string> = {
  key: Key
  // A feed URL with `{name}` placeholders, each one host label, path segment or query value.
  // `{scheme}` is the page's scheme, `{root}` its scheme, host and base path, `{name*}` one or
  // more path segments, and a whole query parameter such as `?{query}` a query the page passes.
  template: string
  format?: FeedFormat
  // Another spelling of one feed, such as a legacy host, directly under the row it spells. Its
  // canonical row is the nearest row above it with the same key and format and no `isAlias`, and
  // the table throws when there is none.
  isAlias?: boolean
  // A row `getFeedUrl` builds and `getFeedHint` never reads, such as a feed on a site's own
  // domain, where nothing in the URL names the platform.
  isBuildOnly?: boolean
  // How the row's query values are written: `minimal`, the default, escapes only what would change
  // the URL's structure, and `form` encodes as `URLSearchParams` does, `:` as `%3A` and a space as
  // `+`.
  queryEncoding?: 'minimal' | 'form'
}

// A value left undefined is no value, so the row it would fill is skipped.
export type PlatformFeedParams = Record<string, string | undefined>

export type PlatformFeedTableOptions = {
  // The hosts a `{host}` placeholder stands for, with every one-label tenant under `tenantDomains`.
  // A pattern stands for one name across suffixes, such as `/^example\.(?:com|de)$/`, anchored at
  // both ends, and matches the host as given or without `www`.
  hosts?: Array<string | RegExp>
  // The domains a `{domain}` placeholder stands for. A pattern stands for a family of domains,
  // such as `/^blogspot\.(?:com|com\.[a-z]{2})$/`, anchored at both ends.
  tenantDomains?: Array<string | RegExp>
  // Whether `www` can be a tenant, so `www.example.com` matches a `{user}.example.com` row.
  isWwwTenant?: boolean
  // Whether `www` in front of a tenant label is dropped, so `www.alice.example.com` matches as
  // `alice.example.com`.
  isWwwTenantPrefix?: boolean
}

// A table's methods take only the keys of its rows, so a key the table does not hold fails the
// typecheck.
export type PlatformFeedTable<Key extends string = string> = {
  getFeedUrl: (key: Key, params?: PlatformFeedParams, format?: FeedFormat) => string | undefined
  getFeedEntry: (
    key: Key,
    params?: PlatformFeedParams,
    format?: FeedFormat,
  ) => FeedEntry | undefined
  getFeedSpellings: (
    key: Key,
    params?: PlatformFeedParams,
    format?: FeedFormat,
  ) => FeedEntry | undefined
  getFeedHint: (url: string) => FeedHint | undefined
  forUrl: (
    url: string,
  ) => Pick<PlatformFeedTable<Key>, 'getFeedUrl' | 'getFeedEntry' | 'getFeedSpellings'> | undefined
}

export type Platform = {
  hosts?: Array<string | RegExp>
  tenantDomains?: Array<string | RegExp>
  // A table takes only its own keys, so only a table of no keys stands for every table.
  feeds: PlatformFeedTable<never>
  getFeedHint?: PlatformFeedTable['getFeedHint']
}
