import { getSubdomain, isAnyOf, isHostOf, isRegion, parseUrl } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['pinterest.com', 'www.pinterest.com'], tenant: ['pinterest.com'] }

// A country site such as pinterest.co.uk redirects to its label on pinterest.com, uk.pinterest.com,
// which serves the same profiles and boards.
const isPinterestHost = (host: string): boolean => {
  const parsedUrl = parseUrl(`https://${host}`)

  if (!parsedUrl) {
    return false
  }

  return isHostOf(parsedUrl, hosts.exact) || isRegion(getSubdomain(parsedUrl, hosts.tenant) ?? '')
}

// Profile tabs of a user, which name the user, not a board.
const userSubpaths = ['pins', 'boards', '_saved', '_created', 'followers', 'following']

const isBoard = (value: string): boolean => {
  return !isAnyOf(value, userSubpaths)
}

const feedChecks = { host: isPinterestHost, board: isBoard }
const pageChecks = feedChecks

const feeds = feedRows([
  // Before the board rows, so a pins feed never reads as a board named feed.
  {
    key: 'pins',
    main: 'https://www.pinterest.com/{username}/feed.rss',
    aliases: ['{scheme}://{host}/{username}/feed.rss'],
  },
  {
    key: 'board',
    main: 'https://www.pinterest.com/{username}/{board}.rss',
    aliases: ['{scheme}://{host}/{username}/{board}.rss'],
  },
])

// A Pinterest name carries no dot, so a dotted segment such as robots.txt is a file of the site.
// A profile tab fails the board check and reads as a tab of its user.
const pages = pageRows([
  {
    key: 'board',
    main: '{scheme}://{host}/{username}/{board}{/tail*}',
    checks: { username: dotlessRegex },
  },
  { key: 'user', main: '{scheme}://{host}/{username}', checks: { username: dotlessRegex } },
  { key: 'tab', main: '{scheme}://{host}/{username}{/tail*}', checks: { username: dotlessRegex } },
])

export const pinterest = {
  hosts,
  feeds: defineFeedUrls('pinterest', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
