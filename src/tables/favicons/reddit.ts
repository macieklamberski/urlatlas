import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A subreddit without a community icon has an `icon_img`, and a user without one a Snoovatar.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'api',
    main: '{scheme}://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  { key: 'icon', main: '{scheme}://styles.redditmedia.com{/path*}' },
])

/** @deprecated Use `reddit` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const reddit = defineFaviconUrls('reddit', favicons)
