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

// suffixes: Gitea's own user routes, such as /{owner}.rss, so no owner name ends with one
const userRouteSuffixRegex = /\.(?:atom|gpg|keys|png|rss)$/i

const isOwnerName = (value: string): boolean => {
  return !userRouteSuffixRegex.test(value)
}

// A branch name can contain a slash, as in v11.0/forgejo, and only Gitea knows where it ends, so
// the branch and the file path behind it are read as one value.
const pages = pageRows([
  { key: 'repo', main: '{root}/{owner}/{repo}/src/branch/{branchPath*}' },
  { key: 'repo', main: '{root}/{owner}/{repo}/commits/branch/{branchPath*}' },
  { key: 'repo', main: '{root}/{owner}/{repo}/{*}' },
  { key: 'user', main: '{root}/{owner}.atom' },
  { key: 'user', main: '{root}/{owner}.gpg' },
  { key: 'user', main: '{root}/{owner}.keys' },
  { key: 'user', main: '{root}/{owner}.png' },
  { key: 'user', main: '{root}/{owner}.rss' },
  { key: 'user', main: '{root}/{owner}', checks: { owner: isOwnerName } },
])

export const gitea = {
  hosts,
  feeds: defineFeedUrls('gitea', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts, isRootAtOrigin: true }),
} satisfies Platform
