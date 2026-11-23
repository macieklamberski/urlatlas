import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['write.as', 'www.write.as'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const checks = { username: dotlessRegex }

const feeds = [
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
  { key: 'blog', main: 'https://write.as/{username}/feed/' },
] as const

const pages = [
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/{*}' },
  { key: 'blog', main: 'https://write.as/{username}/{*}' },
] as const

export const writeas = {
  hosts,
  feeds: defineFeedUrls('writeas', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
