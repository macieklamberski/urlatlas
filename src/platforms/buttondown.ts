import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = {
  exact: ['buttondown.com', 'www.buttondown.com', 'buttondown.email', 'www.buttondown.email'],
}

// The legacy buttondown.email host redirects each feed to the same path on buttondown.com.
const feeds = [
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}/rss',
    aliases: ['https://buttondown.email/{username}/rss'],
  },
] as const

const pages = [] as const

export const buttondown = {
  hosts,
  feeds: defineFeedUrls('buttondown', feeds),
  pages: defineUrls(pages),
} satisfies Platform
