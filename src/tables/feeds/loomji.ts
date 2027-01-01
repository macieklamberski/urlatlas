import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/loomji.js'

const feeds = feedRows([
  {
    key: 'commune',
    main: '{scheme}://www.loomji.fr/rss/?code_insee={communeId}',
    aliases: ['{scheme}://www.loomji.fr/rss?code_insee={communeId}'],
  },
  {
    key: 'department',
    main: '{scheme}://www.loomji.fr/rss/?code_dep={departmentId}',
    aliases: ['{scheme}://www.loomji.fr/rss?code_dep={departmentId}'],
  },
  {
    key: 'region',
    main: '{scheme}://www.loomji.fr/rss/?region={region}',
    aliases: ['{scheme}://www.loomji.fr/rss?region={region}'],
  },
  {
    key: 'site',
    main: '{scheme}://www.loomji.fr/rss/',
    aliases: ['{scheme}://www.loomji.fr/rss'],
  },
])

export const loomji = defineFeedUrls('loomji', feeds, { checks })
