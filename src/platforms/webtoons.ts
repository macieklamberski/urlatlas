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

// A series is named by `title_no` on its episode list and on the viewer of one episode.
const pages = [
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/list?title_no={titleNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/{episode}/viewer?title_no={titleNo}',
  },
] as const

export const webtoons = {
  hosts,
  feeds: defineFeedUrls('webtoons', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
