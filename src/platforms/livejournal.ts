import { isAnyOf, isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'
import { getHostLabel } from '../utils/values.js'

const hosts = {
  exact: ['users.livejournal.com', 'community.livejournal.com'],
  tenant: ['livejournal.com'],
}

// The mobile site and the syndication host name a journal in the path, in a form no feed is
// served under.
const pathOnlyHosts = ['m.livejournal.com', 'syndicated.livejournal.com']

const isJournalHost = (host: string): boolean => {
  return !isAnyOf(host, pathOnlyHosts)
}

// The users and community hosts name a journal in the path, so their bare host is no journal.
const isJournalSubdomain = (host: string): boolean => {
  return !isAnyOf(host, [...pathOnlyHosts, ...hosts.exact])
}

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
const checks = { host: isJournalHost, journal: dotlessRegex }

// The feeds of a journal from its root: its own subdomain, as `https://alice.livejournal.com`, or
// the path the users host serves it under, as `https://users.livejournal.com/-alice-`. A tag's
// feeds keep their own rows, so the posts row, which takes any query, reads none as posts.
const feeds = feedRows([
  { key: 'posts-tag', main: '{scheme}://{host}{/base*}/data/rss?tag={tag}', format: 'rss' },
  { key: 'posts-tag', main: '{scheme}://{host}{/base*}/data/atom?tag={tag}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/data/atom', format: 'atom' },
  { key: 'userpics', main: '{scheme}://{host}{/base*}/data/userpics', format: 'atom' },
  // A `{host}` row claims a feed on a journal's subdomain, so the feeds the users, community or www
  // host serves under a journal's path are claimed by their own rows, on that host alone.
  {
    key: 'posts-tag',
    main: '{scheme}://users.livejournal.com/{journal}/data/rss?tag={tag}',
    format: 'rss',
  },
  {
    key: 'posts-tag',
    main: '{scheme}://users.livejournal.com/{journal}/data/atom?tag={tag}',
    format: 'atom',
  },
  { key: 'posts', main: '{scheme}://users.livejournal.com/{journal}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://users.livejournal.com/{journal}/data/atom', format: 'atom' },
  {
    key: 'userpics',
    main: '{scheme}://users.livejournal.com/{journal}/data/userpics',
    format: 'atom',
  },
  {
    key: 'posts-tag',
    main: '{scheme}://community.livejournal.com/{journal}/data/rss?tag={tag}',
    format: 'rss',
  },
  {
    key: 'posts-tag',
    main: '{scheme}://community.livejournal.com/{journal}/data/atom?tag={tag}',
    format: 'atom',
  },
  { key: 'posts', main: '{scheme}://community.livejournal.com/{journal}/data/rss', format: 'rss' },
  {
    key: 'posts',
    main: '{scheme}://community.livejournal.com/{journal}/data/atom',
    format: 'atom',
  },
  {
    key: 'userpics',
    main: '{scheme}://community.livejournal.com/{journal}/data/userpics',
    format: 'atom',
  },
  // The www host serves a journal's feeds under `/users/{journal}` and `/~{journal}`, each
  // answering with a redirect to the same feed on the journal's subdomain.
  {
    key: 'posts-tag',
    main: '{scheme}://www.livejournal.com/users/{journal}/data/rss?tag={tag}',
    format: 'rss',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/data/rss?tag={tag}'],
  },
  {
    key: 'posts-tag',
    main: '{scheme}://www.livejournal.com/users/{journal}/data/atom?tag={tag}',
    format: 'atom',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/data/atom?tag={tag}'],
  },
  {
    key: 'posts',
    main: '{scheme}://www.livejournal.com/users/{journal}/data/rss',
    format: 'rss',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/data/rss'],
  },
  {
    key: 'posts',
    main: '{scheme}://www.livejournal.com/users/{journal}/data/atom',
    format: 'atom',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/data/atom'],
  },
  {
    key: 'userpics',
    main: '{scheme}://www.livejournal.com/users/{journal}/data/userpics',
    format: 'atom',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/data/userpics'],
  },
])

// The www, users and community hosts name a journal in the path, and a journal's own subdomain
// names it in the host. A tag page names its tag after the journal.
const pages = urlRows([
  {
    key: 'tag',
    main: '{scheme}://www.livejournal.com/users/{journal}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/tag/{tag}{/tail*}'],
  },
  {
    key: 'journal',
    main: '{scheme}://www.livejournal.com/users/{journal}{/tail*}',
    aliases: ['{scheme}://www.livejournal.com/~{journal}{/tail*}'],
  },
  { key: 'tag', main: '{scheme}://users.livejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://users.livejournal.com/{journal}{/tail*}' },
  { key: 'tag', main: '{scheme}://community.livejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://community.livejournal.com/{journal}{/tail*}' },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}{/tail*}',
    checks: { host: isJournalSubdomain },
  },
  { key: 'journal', main: '{scheme}://{host}{/tail*}', checks: { host: isJournalSubdomain } },
])

const table = defineFeedUrls('livejournal', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})

// A journal given by name is built on its own subdomain, with `_` in the name written as `-`.
// LiveJournal redirects a name that starts or ends with `_` to its path on the users host, so its
// feeds are built there: `_alice_` gives `https://users.livejournal.com/-alice-/data/rss`. Both
// hosts redirect http to https, so the feeds are built on https whatever the page's scheme.
const getJournalValues = (values: UrlValues): UrlValues => {
  const { journal, ...otherValues } = values

  if (!isString(journal)) {
    return values
  }

  const label = getHostLabel(journal)

  if (label.startsWith('-') || label.endsWith('-')) {
    return { ...otherValues, scheme: 'https', host: 'users.livejournal.com', base: [label] }
  }

  return { ...otherValues, scheme: 'https', host: `${label}.livejournal.com` }
}

export const livejournal = definePlatform({
  hosts,
  feeds: withFeedBuildHooks(table, { values: getJournalValues }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { textCase: true },
  }),
})
