import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['codeberg.org', 'www.codeberg.org', 'gitea.com', 'www.gitea.com'] }

// Every feed comes as Atom and RSS, emitted as two entries, so validation keeps the one a host
// serves. The table claims a feed only on Codeberg and gitea.com: a self-hosted instance is known
// by its session cookie, which a feed URL does not carry. A slashed branch, such as v11.0/forgejo,
// reads as the file history, so the one-segment rows come first, and a repo's activity comes
// before its owner's, so a page with a repo builds the repo's.
const feeds = feedRows([
  { key: 'activity', main: '{root}/{owner}/{repo}.atom', format: 'atom' },
  { key: 'activity', main: '{root}/{owner}/{repo}.rss', format: 'rss' },
  { key: 'activity', main: '{root}/{owner}.atom', format: 'atom' },
  { key: 'activity', main: '{root}/{owner}.rss', format: 'rss' },
  { key: 'releases', main: '{root}/{owner}/{repo}/releases.atom', format: 'atom' },
  { key: 'releases', main: '{root}/{owner}/{repo}/releases.rss', format: 'rss' },
  { key: 'tags', main: '{root}/{owner}/{repo}/tags.atom', format: 'atom' },
  { key: 'tags', main: '{root}/{owner}/{repo}/tags.rss', format: 'rss' },
  {
    key: 'branch-commits',
    main: '{root}/{owner}/{repo}/atom/branch/{branch}',
    format: 'atom',
  },
  {
    key: 'branch-commits',
    main: '{root}/{owner}/{repo}/rss/branch/{branch}',
    format: 'rss',
  },
  {
    key: 'file-history',
    main: '{root}/{owner}/{repo}/atom/branch/{path*}',
    format: 'atom',
  },
  { key: 'file-history', main: '{root}/{owner}/{repo}/rss/branch/{path*}', format: 'rss' },
])

const pages = pageRows([])

export const gitea = {
  hosts,
  feeds: defineFeedUrls('gitea', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
