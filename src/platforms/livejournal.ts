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

// A journal's name becomes its subdomain, so a name that is one of the site's own hosts, as `m`,
// names no journal.
const isJournalName = (journal: string): boolean => {
  const host = `${journal}.livejournal.com`

  return dotlessRegex.test(journal) && isJournalSubdomain(host) && host !== 'www.livejournal.com'
}

// A community whose name starts or ends with `-` or `_` serves its feeds on the community host
// itself, and its path on the users host redirects there.
const edgeNameRegex = /^(?:[-_][^.]*|[^.]*[-_])$/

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
  {
    key: 'posts-tag',
    main: '{scheme}://community.livejournal.com/{edgeJournal}/data/rss?tag={tag}',
    format: 'rss',
    checks: { edgeJournal: edgeNameRegex },
  },
  {
    key: 'posts-tag',
    main: '{scheme}://community.livejournal.com/{edgeJournal}/data/atom?tag={tag}',
    format: 'atom',
    checks: { edgeJournal: edgeNameRegex },
  },
  {
    key: 'posts',
    main: '{scheme}://community.livejournal.com/{edgeJournal}/data/rss',
    format: 'rss',
    checks: { edgeJournal: edgeNameRegex },
  },
  {
    key: 'posts',
    main: '{scheme}://community.livejournal.com/{edgeJournal}/data/atom',
    format: 'atom',
    checks: { edgeJournal: edgeNameRegex },
  },
  {
    key: 'userpics',
    main: '{scheme}://community.livejournal.com/{edgeJournal}/data/userpics',
    format: 'atom',
    checks: { edgeJournal: edgeNameRegex },
  },
  // The users and community hosts serve a journal's feeds under its name, and the www host under
  // `/users/{journal}` and `/~{journal}`, each redirecting to the journal's subdomain, where they
  // are stored. A `{host}` row above claims a feed on the subdomain itself.
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.livejournal.com/data/rss?tag={tag}',
    format: 'rss',
    aliases: [
      '{scheme}://users.livejournal.com/{journal}/data/rss?tag={tag}',
      '{scheme}://community.livejournal.com/{journal}/data/rss?tag={tag}',
      '{scheme}://www.livejournal.com/users/{journal}/data/rss?tag={tag}',
      '{scheme}://www.livejournal.com/~{journal}/data/rss?tag={tag}',
    ],
    checks: { journal: isJournalName },
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.livejournal.com/data/atom?tag={tag}',
    format: 'atom',
    aliases: [
      '{scheme}://users.livejournal.com/{journal}/data/atom?tag={tag}',
      '{scheme}://community.livejournal.com/{journal}/data/atom?tag={tag}',
      '{scheme}://www.livejournal.com/users/{journal}/data/atom?tag={tag}',
      '{scheme}://www.livejournal.com/~{journal}/data/atom?tag={tag}',
    ],
    checks: { journal: isJournalName },
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.livejournal.com/data/rss',
    format: 'rss',
    aliases: [
      '{scheme}://users.livejournal.com/{journal}/data/rss',
      '{scheme}://community.livejournal.com/{journal}/data/rss',
      '{scheme}://www.livejournal.com/users/{journal}/data/rss',
      '{scheme}://www.livejournal.com/~{journal}/data/rss',
    ],
    checks: { journal: isJournalName },
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.livejournal.com/data/atom',
    format: 'atom',
    aliases: [
      '{scheme}://users.livejournal.com/{journal}/data/atom',
      '{scheme}://community.livejournal.com/{journal}/data/atom',
      '{scheme}://www.livejournal.com/users/{journal}/data/atom',
      '{scheme}://www.livejournal.com/~{journal}/data/atom',
    ],
    checks: { journal: isJournalName },
  },
  {
    key: 'userpics',
    main: '{scheme}://{journal}.livejournal.com/data/userpics',
    format: 'atom',
    aliases: [
      '{scheme}://users.livejournal.com/{journal}/data/userpics',
      '{scheme}://community.livejournal.com/{journal}/data/userpics',
      '{scheme}://www.livejournal.com/users/{journal}/data/userpics',
      '{scheme}://www.livejournal.com/~{journal}/data/userpics',
    ],
    checks: { journal: isJournalName },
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

// LiveJournal redirects a subdomain with `_` in its name to the same path with `-`, as
// `vintage_ads.livejournal.com` to `vintage-ads.livejournal.com`, and a name that then starts or
// ends with `-` to its path on the users host, as `getJournalValues` builds it.
const journalHostRegex = /^(\w+:\/\/)([^/.]+)\.livejournal\.com(?=[/?#]|$)/i

const respellJournalHost = (url: string): string => {
  return url.replace(journalHostRegex, (_match, scheme, name) => {
    const label = getHostLabel(name)

    if (label.startsWith('-') || label.endsWith('-')) {
      return `${scheme}users.livejournal.com/${label}`
    }

    return `${scheme}${label}.livejournal.com`
  })
}

export const livejournal = definePlatform({
  hosts,
  feeds: withFeedBuildHooks(table, { values: getJournalValues, url: respellJournalHost }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { textCase: true },
  }),
})
