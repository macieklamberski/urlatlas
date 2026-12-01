import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['webtoons.com', 'www.webtoons.com', 'm.webtoons.com'] }

const checks = { language: isLocale, titleNo: digitsRegex }

const feeds = feedRows([
  {
    key: 'series',
    main: 'https://www.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    aliases: [
      'https://sg.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
      'https://us.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    ],
  },
  // A Canvas series serves its feed under `challenge`, which the row above reads.
  {
    key: 'series',
    main: 'https://www.webtoons.com/{language}/challenge/{name}/rss?title_no={titleNo}',
    variant: 'canvas',
    isBuildOnly: true,
  },
])

// A series is named by `title_no` on its episode list and on the viewer of one episode.
const pages = pageRows([
  {
    key: 'canvas',
    main: '{scheme}://{host}/{language}/canvas/{name}/list?title_no={titleNo}',
  },
  {
    key: 'canvas',
    main: '{scheme}://{host}/{language}/canvas/{name}/{episode}/viewer?title_no={titleNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/list?title_no={titleNo}',
  },
  {
    key: 'series',
    main: '{scheme}://{host}/{language}/{genre}/{name}/{episode}/viewer?title_no={titleNo}',
  },
])

export const webtoonsFeeds = defineFeedUrls('webtoons', feeds, { checks })

export const webtoonsPages = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const webtoons = definePlatform({
  hosts,
  feeds: webtoonsFeeds,
  pages: webtoonsPages,
})
