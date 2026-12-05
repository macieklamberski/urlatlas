import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// A subreddit without a community icon has an `icon_img`, and a user without one a Snoovatar.
const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'api',
    main: 'https://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  { key: 'icon', main: 'https://styles.redditmedia.com{/path*}' },
])

export const reddit = /* @__PURE__ */ defineFaviconUrls('reddit', favicons)
