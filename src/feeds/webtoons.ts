import { checks } from '../pages/webtoons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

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

export const webtoons = defineFeedUrls('webtoons', feeds, { checks })
