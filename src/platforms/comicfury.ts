import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  exact: ['comicfury.com', 'www.comicfury.com'],
  tenants: ['thecomicseries.com', 'thecomicstrip.org', 'the-comic.org', 'webcomic.ws', 'cfw.me'],
}

// A comic name is letters, digits and hyphens.
const comicRegex = /^[A-Za-z0-9-]+$/

const feeds = defineFeedUrls(
  'comicfury',
  [
    { key: 'comic', main: '{scheme}://{host}/rss' },
    { key: 'reader', main: 'https://comicfury.com/read/{comic}/rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { comic: comicRegex },
  },
)

export const comicfury = {
  hosts,
  feeds,
} satisfies Platform
