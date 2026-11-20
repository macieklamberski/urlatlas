import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.aladin.co.kr'] }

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
  // A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
  { checks: { username: dotlessRegex, categoryId: digitsRegex } },
)

export const aladin = {
  hosts,
  feeds,
} satisfies Platform
