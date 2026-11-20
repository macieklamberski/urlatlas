import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bloggang.com', 'www.bloggang.com'], tenants: ['bloggang.com'] }
// The mobile site is no blog: m.bloggang.com/rss redirects to www.bloggang.com/rss/.
const mobileHosts = ['m.bloggang.com']

const isBlogHost = (host: string): boolean => {
  return !isAnyOf(host, mobileHosts)
}

const checks = { host: isBlogHost }

const feeds = [{ key: 'posts', main: '{scheme}://{host}/rss' }] as const

const pages = [] as const

export const bloggang = {
  hosts,
  feeds: defineFeedUrls('bloggang', feeds, { hosts: { tenants: hosts.tenants }, checks }),
  pages: defineUrls(pages, { hosts: { tenants: hosts.tenants }, checks }),
} satisfies Platform
