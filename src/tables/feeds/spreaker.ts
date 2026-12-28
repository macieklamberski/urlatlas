import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/spreaker.js'

const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  // The same feed cut to its newest episodes, as `items/3`. Above the row without a
  // count, since a build takes the first row its values fill.
  {
    key: 'podcast',
    main: '{scheme}://www.spreaker.com/show/{showId}/episodes/feed/items/{count}',
  },
  { key: 'podcast', main: '{scheme}://www.spreaker.com/show/{showId}/episodes/feed' },
  // A user with one show answers 301 to that show's feed. A user with no show or with several
  // answers 404.
  { key: 'podcast', main: '{scheme}://www.spreaker.com/user/{userId}/episodes/feed' },
])

// A private show's feed carries its `key`, and Spreaker answers the same with any other parameter,
// so a main URL keeps none.
export const spreaker = defineFeedUrls('spreaker', feeds, { checks, isQueryKept: false })
