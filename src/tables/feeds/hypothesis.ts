import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/hypothesis.js'

const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://hypothes.is/stream.atom?user={username}',
    format: 'atom',
    aliases: ['{scheme}://hypothes.is/stream.atom?user=acct:{username}@hypothes.is'],
  },
  {
    key: 'user',
    main: '{scheme}://hypothes.is/stream.rss?user={username}',
    format: 'rss',
    aliases: ['{scheme}://hypothes.is/stream.rss?user=acct:{username}@hypothes.is'],
  },
  {
    key: 'tag',
    main: '{scheme}://hypothes.is/stream.atom?tags={tag}',
    format: 'atom',
    aliases: [
      "{scheme}://hypothes.is/stream.atom?tags='{tag}'",
      '{scheme}://hypothes.is/stream.atom?tags="{tag}"',
      '{scheme}://hypothes.is/stream.atom?tag={tag}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://hypothes.is/stream.rss?tags={tag}',
    format: 'rss',
    aliases: [
      "{scheme}://hypothes.is/stream.rss?tags='{tag}'",
      '{scheme}://hypothes.is/stream.rss?tags="{tag}"',
      '{scheme}://hypothes.is/stream.rss?tag={tag}',
    ],
  },
])

// The server reads a username and a tag in any letter case.
export const hypothesis = defineFeedUrls('hypothesis', feeds, {
  hosts,
  lenient: { valueCase: ['username', 'tag'] },
})
