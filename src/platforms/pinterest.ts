import { getSubdomain, isHostOf, isRegion, parseUrl } from 'trousse'
import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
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

const checks = { host: isPinterestHost }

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
const pages = pageRows([
  // A profile's tabs are fixed routes, not boards.
  { key: 'user', main: '{scheme}://{host}/{username}/_saved{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}/_created{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}/pins{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}/boards{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}/followers{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{username}/following{/tail*}' },
  {
    key: 'board',
    main: '{scheme}://{host}/{username}/{board}{/tail*}',
    checks: { username: dotlessRegex },
  },
  { key: 'user', main: '{scheme}://{host}/{username}', checks: { username: dotlessRegex } },
])

// A user without an avatar gets a generic image.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://s.pinimg.com/images/user/default_{size}.png' },
])

export const pinterest = definePlatform({
  hosts,
  feeds: defineFeedUrls('pinterest', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { trailingSlash: true } }),
  favicons: defineFaviconUrls('pinterest', favicons),
})
