import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['write.as', 'www.write.as'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
const usernameRegex = /^[^.]+$/

const feeds = defineFeedUrls(
  'writeas',
  [
    { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
    { key: 'blog', main: 'https://write.as/{username}/feed/' },
  ],
  {
    checks: { username: usernameRegex },
  },
)

export const writeas = {
  hosts,
  feeds,
} satisfies Platform
