import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['behance.net', 'www.behance.net'] }

// Routes of the site, which name no user: /search/projects is a search, not a profile tab.
const sitePaths = ['search']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, sitePaths)
}

const checks = { username: isUsername }

const feeds = [
  { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
  { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
] as const

const pages = [] as const

export const behance = {
  hosts,
  feeds: defineFeedUrls('behance', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
