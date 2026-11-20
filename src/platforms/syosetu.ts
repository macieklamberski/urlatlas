import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['mypage.syosetu.com'] }

const feeds = defineFeedUrls(
  'syosetu',
  [
    { key: 'author', main: 'https://api.syosetu.com/writernovel/{writerId}.Atom' },
    { key: 'activity', main: 'https://api.syosetu.com/writer/{writerId}.Atom' },
    { key: 'all-novels', main: 'https://api.syosetu.com/allnovel.Atom' },
  ],
  // A writer id is digits.
  {
    checks: { writerId: digitsRegex },
  },
)

export const syosetu = {
  hosts,
  feeds,
} satisfies Platform
