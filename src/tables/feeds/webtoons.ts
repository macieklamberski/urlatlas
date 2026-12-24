import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/webtoons.js'

const feeds = feedRows([
  {
    key: 'series',
    main: '{scheme}://www.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    aliases: [
      '{scheme}://sg.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
      '{scheme}://us.webtoons.com/{language}/{genre}/{name}/rss?title_no={titleNo}',
    ],
  },
  // A Canvas series serves its feed under `challenge`, which the row above reads.
  {
    key: 'series',
    main: '{scheme}://www.webtoons.com/{language}/challenge/{name}/rss?title_no={titleNo}',
    variant: 'canvas',
    isBuildOnly: true,
  },
])

export const webtoons = defineFeedUrls('webtoons', feeds, { checks })
