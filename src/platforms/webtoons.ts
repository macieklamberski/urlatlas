import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['webtoons.com', 'www.webtoons.com', 'm.webtoons.com'] }

const feeds = defineFeedUrls(
  'webtoons',
  [
    {
      key: 'series',
      main: 'https://www.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
      aliases: [
        'https://sg.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
        'https://us.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
      ],
    },
  ],
  // A title number is digits.
  {
    checks: { language: isLocale, titleNo: digitsRegex },
  },
)

export const webtoons = {
  hosts,
  feeds,
} satisfies Platform
