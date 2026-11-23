import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = {
  exact: ['users.livejournal.com', 'community.livejournal.com'],
  tenants: ['livejournal.com'],
}

// The mobile site and the syndication host name a journal in the path, in a form no feed is
// served under.
const pathOnlyHosts = ['m.livejournal.com', 'syndicated.livejournal.com']

const isJournalHost = (host: string): boolean => {
  return !isAnyOf(host, pathOnlyHosts)
}

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
const checks = { host: isJournalHost, journal: dotlessRegex }

// The feeds of a journal from its root: its own subdomain, as `https://alice.livejournal.com`, or
// the path the users host serves it under, as `https://users.livejournal.com/-alice-`. A tag's
// feeds keep their own rows, so the posts row, which takes any query, reads none as posts.
const feeds = feedRows([
  { key: 'posts-tag', main: '{root}/data/rss?tag={tag}', format: 'rss' },
  { key: 'posts-tag', main: '{root}/data/atom?tag={tag}', format: 'atom' },
  { key: 'posts', main: '{root}/data/rss', format: 'rss' },
  { key: 'posts', main: '{root}/data/atom', format: 'atom' },
  { key: 'userpics', main: '{root}/data/userpics', format: 'atom' },
  // A `{root}` row claims a feed on a journal's subdomain, so the feeds the users or community host
  // serves under a journal's path are claimed by their own rows, on that host alone.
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
])

const pages = pageRows([])

export const livejournal = {
  hosts,
  feeds: defineFeedUrls('livejournal', feeds, { hosts: { tenants: hosts.tenants }, checks }),
  pages: definePageUrls(pages, { hosts: { tenants: hosts.tenants }, checks }),
} satisfies Platform
