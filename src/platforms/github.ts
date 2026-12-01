import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['github.com', 'www.github.com'] }

// A user or organization name carries no dot, so a dotted segment such as robots.txt is a file.
const checks = { owner: dotlessRegex }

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
    main: 'https://github.com/{owner}/{repo}/commits/{branch}{/path*}.atom',
  },
])

// An organization page under /orgs is the page of that owner. A tree or blob path the rows above
// do not read, as `/tree/main/src`, falls to the open repository row.
const pages = pageRows([
  {
    key: 'discussions',
    main: 'https://github.com/orgs/{org}/discussions/categories/{category}{/tail*}',
  },
  { key: 'discussions', main: 'https://github.com/orgs/{org}/discussions{/tail*}' },
  { key: 'user', main: 'https://github.com/orgs/{owner}{/tail*}' },
  { key: 'user', main: 'https://github.com/{owner}' },
  { key: 'user', main: 'https://github.com/{owner}.atom' },
  { key: 'user', main: 'https://github.com/{owner}.gpg' },
  { key: 'user', main: 'https://github.com/{owner}.keys' },
  { key: 'user', main: 'https://github.com/{owner}.png' },
  { key: 'repo-wiki', main: 'https://github.com/{owner}/{repo}/wiki{/tail*}' },
  {
    key: 'repo-discussions',
    main: 'https://github.com/{owner}/{repo}/discussions/categories/{category}{/tail*}',
  },
  { key: 'repo-discussions', main: 'https://github.com/{owner}/{repo}/discussions{/tail*}' },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/tree/{branch}',
    aliases: ['https://github.com/{owner}/{repo}/commits/{branch}'],
  },
  {
    key: 'repo',
    main: 'https://github.com/{owner}/{repo}/blob/{branch}{/path*}',
    aliases: ['https://github.com/{owner}/{repo}/commits/{branch}{/path*}'],
  },
  { key: 'repo', main: 'https://github.com/{owner}/{repo}{/tail*}' },
])

// An organization's discussions page names the organization `org`.
const favicons = faviconRows([
  { key: 'icon', main: 'https://github.com/{owner}.png' },
  { key: 'icon', main: 'https://github.com/{org}.png', isBuildOnly: true },
])

export const githubFeeds = defineFeedUrls('github', feeds, { checks })

export const githubPages = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })

export const githubFavicons = defineFaviconUrls('github', favicons)

export const github = definePlatform({
  hosts,
  feeds: githubFeeds,
  pages: githubPages,
  favicons: githubFavicons,
})
