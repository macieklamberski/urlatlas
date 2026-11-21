import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The hosts that name a journal by the first path segment, so a feed there sits under that name.
const hosts = {
  exact: ['asylums.insanejournal.com', 'feeds.insanejournal.com', 'users.insanejournal.com'],
  tenants: ['insanejournal.com'],
}

const isPathHost = (host: string): boolean => {
  return isAnyOf(host, hosts.exact)
}

const isJournalHost = (host: string): boolean => {
  return !isPathHost(host)
}

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
const checks = { journal: dotlessRegex }
// A feed under a journal's path is a feed on a path host alone, and `www` in front of one is no
// path host.
const pathChecks = { host: isPathHost }
// A path host names the journal in the first path segment, so `/data/rss` at its root is no feed.
const rootChecks = { host: isJournalHost }

// A feed under a journal's path is built on the host of its page, so the build rows come first:
// a page fills the `{host}` of a subdomain row too.
const feeds = feedRows([
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/rss?tag={tag}',
    format: 'rss',
    checks: rootChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/atom?tag={tag}',
    format: 'atom',
    checks: rootChecks,
  },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss', checks: rootChecks },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom', checks: rootChecks },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom', checks: rootChecks },
])

const pages = pageRows([])

export const insanejournal = {
  hosts,
  feeds: defineFeedUrls('insanejournal', feeds, { hosts: { tenants: hosts.tenants }, checks }),
  pages: definePageUrls(pages, { hosts: { tenants: hosts.tenants }, checks }),
} satisfies Platform
