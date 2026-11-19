import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = {
  exact: ['comicfury.com', 'www.comicfury.com'],
  tenants: ['thecomicseries.com', 'thecomicstrip.org', 'the-comic.org', 'webcomic.ws', 'cfw.me'],
}

const feeds = defineFeedUrls(
  'comicfury',
  [
    { key: 'comic', main: '{scheme}://{host}/rss' },
    { key: 'reader', main: 'https://comicfury.com/read/{comic}/rss' },
  ],
  { hosts: { tenants: hosts.tenants } },
)

export const comicfury = {
  hosts,
  feeds,
} satisfies Platform
