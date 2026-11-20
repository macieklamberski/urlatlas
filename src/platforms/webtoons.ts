import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['webtoons.com', 'www.webtoons.com', 'm.webtoons.com'] }

// A title number is digits.
const checks = { language: isLocale, titleNo: digitsRegex }

const feeds = [
  {
    key: 'series',
    main: 'https://www.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    aliases: [
      'https://sg.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
      'https://us.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    ],
  },
] as const

const pages = [] as const

export const webtoons = {
  hosts,
  feeds: defineFeedUrls('webtoons', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
