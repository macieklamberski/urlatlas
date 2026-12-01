import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = {
  exact: ['comicfury.com', 'www.comicfury.com'],
  tenant: ['thecomicseries.com', 'thecomicstrip.org', 'the-comic.org', 'webcomic.ws', 'cfw.me'],
}

// A comic name is letters, digits and hyphens.
const comicRegex = /^[A-Za-z0-9-]+$/

// A comic's host names the comic in its first label.
const isComicHost = (host: string): boolean => {
  return comicRegex.test(host.split('.')[0])
}

const checks = { comic: comicRegex, host: isComicHost }

// Every comic answers on thecomicseries.com, whichever of the domains it picked.
const feeds = feedRows([
  { key: 'comic', main: '{scheme}://{comic}.thecomicseries.com/rss' },
  { key: 'comic', main: '{scheme}://{host}/rss' },
  { key: 'reader', main: 'https://comicfury.com/read/{comic}/rss' },
])

// On the apex a comic's profile names it in the `url` query, and its reader in the path.
const pages = pageRows([
  { key: 'profile', main: 'https://comicfury.com/comicprofile.php?url={comic}' },
  { key: 'reader', main: 'https://comicfury.com/read/{comic}{/tail*}' },
  { key: 'comic', main: '{scheme}://{comic}.{domain}{/tail*}' },
])

export const comicfuryFeeds = defineFeedUrls('comicfury', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})

export const comicfuryPages = definePageUrls(pages, { hosts: { tenant: hosts.tenant }, checks })

export const comicfury = definePlatform({
  hosts,
  feeds: comicfuryFeeds,
  pages: comicfuryPages,
})
