import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['bloggang.com', 'www.bloggang.com'], tenants: ['bloggang.com'] }
// The mobile site is no blog: m.bloggang.com/rss redirects to www.bloggang.com/rss/.
const mobileHosts = ['m.bloggang.com']

const isBlogHost = (host: string): boolean => {
  return !isAnyOf(host, mobileHosts)
}

const feeds = defineFeedUrls('bloggang', [{ key: 'posts', main: '{scheme}://{host}/rss' }], {
  hosts: { tenants: hosts.tenants },
  checks: { host: isBlogHost },
})

export const bloggang = {
  hosts,
  feeds,
} satisfies Platform
