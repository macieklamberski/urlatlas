import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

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

const feeds = defineFeedUrls(
  'comicfury',
  [
    { key: 'comic', main: '{scheme}://{host}/rss' },
    { key: 'reader', main: 'https://comicfury.com/read/{comic}/rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { comic: comicRegex, host: isComicHost },
  },
)

export const comicfury = {
  hosts,
  feeds,
} satisfies Platform
