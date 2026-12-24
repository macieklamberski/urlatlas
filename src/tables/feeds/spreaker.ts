import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/spreaker.js'

const feeds = feedRows([
  { key: 'podcast', main: '{scheme}://www.spreaker.com/show/{showId}/episodes/feed' },
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`.
  {
    key: 'podcast',
    main: '{scheme}://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
  // A user with one show answers 301 to that show's feed. A user with no show or with several
  // answers 404.
  { key: 'podcast', main: '{scheme}://www.spreaker.com/user/{userId}/episodes/feed' },
])

// A private show's feed carries its `key`, and Spreaker answers the same with any other parameter,
// so a main URL keeps none.
export const spreaker = defineFeedUrls('spreaker', feeds, { checks, isQueryKept: false })
