import type { FeedUrlRow, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

type JournalFeedKey = 'posts' | 'posts-tag' | 'userpics'

const hosts = {
  exact: ['users.livejournal.com', 'community.livejournal.com'],
  tenants: ['livejournal.com'],
}

// A `{root}` row claims a feed on a journal's subdomain, so the feeds the users or community host
// serves under a journal's path are claimed by their own rows, on that host alone.
const pathRows = hosts.exact.flatMap((host): Array<FeedUrlRow<JournalFeedKey>> => {
  return [
    { key: 'posts-tag', main: `{scheme}://${host}/{journal}/data/rss?tag={tag}`, format: 'rss' },
    { key: 'posts-tag', main: `{scheme}://${host}/{journal}/data/atom?tag={tag}`, format: 'atom' },
    { key: 'posts', main: `{scheme}://${host}/{journal}/data/rss`, format: 'rss' },
    { key: 'posts', main: `{scheme}://${host}/{journal}/data/atom`, format: 'atom' },
    { key: 'userpics', main: `{scheme}://${host}/{journal}/data/userpics`, format: 'atom' },
  ]
})

// The feeds of a journal from its root: its own subdomain, as `https://alice.livejournal.com`, or
// the path the users host serves it under, as `https://users.livejournal.com/-alice-`. A tag's
// feeds keep their own rows, so the posts row, which takes any query, reads none as posts.
const feeds = defineFeedUrls<JournalFeedKey>(
  'livejournal',
  [
    { key: 'posts-tag', main: '{root}/data/rss?tag={tag}', format: 'rss' },
    { key: 'posts-tag', main: '{root}/data/atom?tag={tag}', format: 'atom' },
    { key: 'posts', main: '{root}/data/rss', format: 'rss' },
    { key: 'posts', main: '{root}/data/atom', format: 'atom' },
    { key: 'userpics', main: '{root}/data/userpics', format: 'atom' },
    ...pathRows,
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const livejournal = {
  hosts,
  feeds,
} satisfies Platform
