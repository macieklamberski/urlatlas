import type { FeedUrlRow, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

type JournalFeedKey = 'posts' | 'posts-tag' | 'userpics'

// The hosts that name a journal by the first path segment, so a feed there sits under that name.
const hosts = {
  exact: ['asylums.insanejournal.com', 'feeds.insanejournal.com', 'users.insanejournal.com'],
  tenants: ['insanejournal.com'],
}

// A `{host}` row claims on every subdomain, so a feed under a journal's path is claimed by a row
// of its own host alone.
const pathRows = hosts.exact.flatMap((host): Array<FeedUrlRow<JournalFeedKey>> => {
  return [
    { key: 'posts-tag', main: `{scheme}://${host}/{journal}/data/rss?tag={tag}`, format: 'rss' },
    { key: 'posts-tag', main: `{scheme}://${host}/{journal}/data/atom?tag={tag}`, format: 'atom' },
    { key: 'posts', main: `{scheme}://${host}/{journal}/data/rss`, format: 'rss' },
    { key: 'posts', main: `{scheme}://${host}/{journal}/data/atom`, format: 'atom' },
    { key: 'userpics', main: `{scheme}://${host}/{journal}/data/userpics`, format: 'atom' },
  ]
})

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
const checks = { journal: dotlessRegex }

// A feed under a journal's path is built on the host of its page, so the build rows come first:
// a page fills the `{host}` of a subdomain row too.
const feeds = [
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
  ...pathRows,
  { key: 'posts-tag', main: '{scheme}://{host}/data/rss?tag={tag}', format: 'rss' },
  { key: 'posts-tag', main: '{scheme}://{host}/data/atom?tag={tag}', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom' },
] as const

const pages = [] as const

export const insanejournal = {
  hosts,
  feeds: defineFeedUrls('insanejournal', feeds, { hosts: { tenants: hosts.tenants }, checks }),
  pages: defineUrls(pages, { hosts: { tenants: hosts.tenants }, checks }),
} satisfies Platform
