import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts, respellCodes } from '../pages/govdelivery.js'

// `item_updates.rss` answers 404, and the topic it names keeps its feed.
const feeds = feedRows([
  {
    key: 'topic',
    main: '{scheme}://public.govdelivery.com/topics/{account}_{topicNumber}/feed.rss',
    aliases: [
      '{scheme}://service.govdelivery.com/topics/{account}_{topicNumber}/feed.rss',
      '{scheme}://service.govdelivery.com/service/rss/item_updates.rss?code={account}_{topicNumber}',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://public.govdelivery.com/accounts/{account}/feed.rss',
    aliases: ['{scheme}://{host}/accounts/{account}/feed.rss'],
  },
  {
    key: 'widget',
    main: '{scheme}://public.govdelivery.com/accounts/{account}/widgets/{widget}.rss',
    aliases: ['{scheme}://{host}/accounts/{account}/widgets/{widget}.rss'],
  },
])

const table = defineFeedUrls('govdelivery', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
  isQueryKept: false,
})

export const govdelivery = withFeedBuildHooks(table, { url: respellCodes })
