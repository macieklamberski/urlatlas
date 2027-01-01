import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A community runs on its own domain, so its feeds are built here but not claimed. `view=rss`
// turns a page into its feed. A section is a plugin's folder, as `blog`, `bookmarks`, `discussion`
// or `file`. The id picks a group and an entry, whatever name follows it.
const feeds = feedRows([
  { key: 'activity', main: '{scheme}://{host}{/base*}/activity?view=rss' },
  {
    key: 'group',
    main: '{scheme}://{host}{/base*}/groups/profile/{groupId}?view=rss',
    aliases: ['{scheme}://{host}{/base*}/groups/profile/{groupId}/{slug}?view=rss'],
  },
  { key: 'friends', main: '{scheme}://{host}{/base*}/friends/{username}?view=rss' },
  { key: 'section', main: '{scheme}://{host}{/base*}/{section}/all?view=rss' },
  { key: 'user-section', main: '{scheme}://{host}{/base*}/{section}/owner/{username}?view=rss' },
  {
    key: 'group-section',
    main: '{scheme}://{host}{/base*}/{section}/group/{groupId}/all?view=rss',
  },
  {
    key: 'entry',
    main: '{scheme}://{host}{/base*}/{section}/view/{entryId}?view=rss',
    aliases: ['{scheme}://{host}{/base*}/{section}/view/{entryId}/{slug}?view=rss'],
  },
])

export const elgg = defineFeedUrls('elgg', feeds, {
  checks: { groupId: digitsRegex, entryId: digitsRegex },
  lenient: { trailingSlash: true },
})
