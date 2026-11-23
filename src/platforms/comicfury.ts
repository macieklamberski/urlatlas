import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = {
  exact: ['comicfury.com', 'www.comicfury.com'],
  tenants: ['thecomicseries.com', 'thecomicstrip.org', 'the-comic.org', 'webcomic.ws', 'cfw.me'],
}

// A comic name is letters, digits and hyphens.
const comicRegex = /^[A-Za-z0-9-]+$/

// A comic's host names the comic in its first label.
const isComicHost = (host: string): boolean => {
  return comicRegex.test(host.split('.')[0])
}

const checks = { comic: comicRegex, host: isComicHost }

const feeds = feedRows([
  { key: 'comic', main: '{scheme}://{host}/rss' },
  { key: 'reader', main: 'https://comicfury.com/read/{comic}/rss' },
])

// On the apex a comic's profile names it in the `url` query, and its reader in the path.
const pages = pageRows([
  { key: 'profile', main: 'https://comicfury.com/comicprofile.php?url={comic}' },
  { key: 'reader', main: 'https://comicfury.com/read/{comic}/{*}' },
])

export const comicfury = {
  hosts,
  feeds: defineFeedUrls('comicfury', feeds, { hosts: { tenants: hosts.tenants }, checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
