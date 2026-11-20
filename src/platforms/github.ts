import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['github.com', 'www.github.com'] }

// A user or organization name carries no dot, so a dotted segment such as robots.txt is a file.
// /orgs is the route of the organization pages, so /orgs/acme/releases.atom names no repository.
const isOwner = (value: string): boolean => {
  return dotlessRegex.test(value) && !isAnyOf(value, 'orgs')
}

const checks = { owner: isOwner }

// The private feed of a signed-in user answers only with its `token`, so it is claimed and never
// built. Its tokenless spelling goes before the activity row, which would read it as the owner
// `{owner}.private`.
const feeds = feedRows([
  { key: 'private-activity', main: 'https://github.com/{owner}.private.atom?token={token}' },
  { key: 'private-activity', main: 'https://github.com/{owner}.private.atom' },
  { key: 'activity', main: 'https://github.com/{owner}.atom' },
  { key: 'releases', main: 'https://github.com/{owner}/{repo}/releases.atom' },
  { key: 'commits', main: 'https://github.com/{owner}/{repo}/commits.atom' },
  { key: 'tags', main: 'https://github.com/{owner}/{repo}/tags.atom' },
  { key: 'wiki', main: 'https://github.com/{owner}/{repo}/wiki.atom' },
  { key: 'discussions', main: 'https://github.com/orgs/{org}/discussions.atom' },
  { key: 'discussions', main: 'https://github.com/{owner}/{repo}/discussions.atom' },
  {
    key: 'discussion-category',
    main: 'https://github.com/orgs/{org}/discussions/categories/{category}.atom',
  },
  {
    key: 'discussion-category',
    main: 'https://github.com/{owner}/{repo}/discussions/categories/{category}.atom',
  },
  { key: 'branch-commits', main: 'https://github.com/{owner}/{repo}/commits/{branch}.atom' },
  {
    key: 'file-history',
    main: 'https://github.com/{owner}/{repo}/commits/{branch}/{path*}.atom',
  },
])

// An organization page under /orgs is the page of that owner. A tree or blob path the rows above
// do not read, as `/tree/main/src`, falls to the open repository row.
const pages = pageRows([
  {
    key: 'discussions',
    main: 'https://github.com/orgs/{org}/discussions/categories/{category}/{*}',
  },
  { key: 'discussions', main: 'https://github.com/orgs/{org}/discussions/{*}' },
  { key: 'user', main: 'https://github.com/orgs/{owner}/{*}' },
  { key: 'user', main: 'https://github.com/{owner}' },
  { key: 'user', main: 'https://github.com/{owner}.atom' },
  { key: 'user', main: 'https://github.com/{owner}.gpg' },
  { key: 'user', main: 'https://github.com/{owner}.keys' },
  { key: 'user', main: 'https://github.com/{owner}.png' },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/{section}/categories/{category}/{*}',
    checks: { section: /^discussions$/i },
  },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/{section}/{*}',
    checks: { section: /^(?:wiki|discussions)$/i },
  },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/tree/{branch}',
    aliases: ['https://github.com/{owner}/{repo}/commits/{branch}'],
  },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/blob/{branch}/{path*}',
    aliases: ['https://github.com/{owner}/{repo}/commits/{branch}/{path*}'],
  },
  { key: 'repo', main: 'https://github.com/{owner}/{repo}/{*}' },
])

export const github = {
  hosts,
  feeds: defineFeedUrls('github', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
