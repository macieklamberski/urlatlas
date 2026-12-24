import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'messages', main: '{scheme}://lore.kernel.org/{inbox}/new.atom' },
  { key: 'thread', main: '{scheme}://lore.kernel.org/{inbox}/{messageId}/t.atom' },
  // An inbox can sit at any depth below its host, so its feeds are built with the inbox path as
  // the folder. A self-hosted inbox has nothing in its URL that names the software, so these are
  // not claimed.
  { key: 'messages', main: '{scheme}://{host}{/base*}/new.atom', isBuildOnly: true },
  { key: 'thread', main: '{scheme}://{host}{/base*}/{messageId}/t.atom', isBuildOnly: true },
])

export const publicInbox = defineFeedUrls('public-inbox', feeds)
