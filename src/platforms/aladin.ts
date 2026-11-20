import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
const usernameRegex = /^[^.]+$/

const feeds = defineFeedUrls(
  'aladin',
  [
    {
      key: 'category',
      main: 'https://blog.aladin.co.kr/{username}/category/{categoryId}/rss',
    },
    { key: 'posts', main: 'https://blog.aladin.co.kr/{username}/rss' },
  ],
  // A category id is digits.
  {
    checks: { username: usernameRegex, categoryId: digitsRegex },
  },
)

export const aladin = {
  hosts,
  feeds,
} satisfies Platform
