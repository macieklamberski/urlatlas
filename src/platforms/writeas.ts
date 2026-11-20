import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['write.as', 'www.write.as'] }

const feeds = defineFeedUrls(
  'writeas',
  [
    { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
    { key: 'blog', main: 'https://write.as/{username}/feed/' },
  ],
  // A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
  { checks: { username: dotlessRegex } },
)

export const writeas = {
  hosts,
  feeds,
} satisfies Platform
