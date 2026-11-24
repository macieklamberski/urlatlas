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
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}/{repo}.atom', format: 'atom' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}/{repo}.rss', format: 'rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}.atom', format: 'atom' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}.rss', format: 'rss' },
  {
    key: 'releases',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/releases.atom',
    format: 'atom',
  },
  { key: 'releases', main: '{scheme}://{host}{/base*}/{owner}/{repo}/releases.rss', format: 'rss' },
  { key: 'tags', main: '{scheme}://{host}{/base*}/{owner}/{repo}/tags.atom', format: 'atom' },
  { key: 'tags', main: '{scheme}://{host}{/base*}/{owner}/{repo}/tags.rss', format: 'rss' },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/atom/branch/{branch}',
    format: 'atom',
  },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/rss/branch/{branch}',
    format: 'rss',
  },
  {
    key: 'file-history',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/atom/branch{/path*}',
    format: 'atom',
  },
  {
    key: 'file-history',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/rss/branch{/path*}',
    format: 'rss',
  },
])

// suffixes: Gitea's own user routes, such as /{owner}.rss, so no owner name ends with one
const userRouteSuffixRegex = /\.(?:atom|gpg|keys|png|rss)$/i

const isOwnerName = (value: string): boolean => {
  return !userRouteSuffixRegex.test(value)
}

// A branch name can contain a slash, as in v11.0/forgejo, and only Gitea knows where it ends, so
// the branch and the file path behind it are read as one value.
const pages = pageRows([
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}/src/branch{/branchPath*}' },
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}/commits/branch{/branchPath*}' },
  { key: 'repo', main: '{scheme}://{host}{/base*}/{owner}/{repo}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.atom' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.gpg' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.keys' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.png' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}.rss' },
  { key: 'user', main: '{scheme}://{host}{/base*}/{owner}', checks: { owner: isOwnerName } },
])

export const gitea = {
  hosts,
  feeds: defineFeedUrls('gitea', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
