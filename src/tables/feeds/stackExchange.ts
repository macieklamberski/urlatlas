import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, options } from '../pages/stackExchange.js'

// The `tagnames` query serves the same items as the tag path, and the weekly and monthly hot lists
// are the site feed sorted. The rows past the user feed are claimed only: chat starred messages,
// Area 51 proposals and a network tag set. The network host, stackexchange.com, serves only the
// network-wide feed and tag sets, and a user id there is a network profile id. So it is no
// `{host}` of the table, and the last rows write it out.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'tag', main: '{scheme}://{host}/feeds/tag/{tag}?sort={sort}' },
  // Removal candidate: a feed of one setting the reader picks.
  // The `tagnames` spelling with a sort, which the bare tag row's main URL cannot hold.
  { key: 'tag', main: '{scheme}://{host}/feeds/tag?sort={sort}&tagnames={tag}' },
  {
    key: 'tag',
    main: '{scheme}://{host}/feeds/tag/{tag}',
    aliases: ['{scheme}://{host}/feeds/tag?tagnames={tag}'],
  },
  { key: 'question', main: '{scheme}://{host}/feeds/question/{questionId}' },
  { key: 'user', main: '{scheme}://{host}/feeds/user/{userId}' },
  { key: 'chat-starred', main: '{scheme}://{host}/feeds/rooms/starred/{roomId}' },
  { key: 'proposal', main: '{scheme}://{host}/feeds/proposal/{proposalId}' },
  { key: 'tagset', main: '{scheme}://{host}/feeds/tagsets/{tagsetId}/{name}' },
  { key: 'collective', main: '{scheme}://{host}/feeds/collectives/{collective}' },
  { key: 'newest', main: '{scheme}://{host}/feeds' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://{host}/feeds/week' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://{host}/feeds/month' },
  { key: 'tagset', main: '{scheme}://stackexchange.com/feeds/tagsets/{tagsetId}/{name}' },
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds/week' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'newest', main: '{scheme}://stackexchange.com/feeds/month' },
])

export const stackExchange = defineFeedUrls('stackexchange', feeds, {
  ...options,
  checks,
  lenient: { tenantWww: true, trailingSlash: true },
})
