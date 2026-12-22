import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A subreddit without a community icon has an `icon_img`, and a user without one a Snoovatar.
const icons = iconRows([
  {
    key: 'subreddit',
    main: '{scheme}://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'user',
    main: '{scheme}://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  // A subreddit's icon and a user's share the host and the path shape.
  { key: 'image', main: '{scheme}://styles.redditmedia.com{/path*}' },
  // A subreddit's search and wiki show its icon, and a user's other pages the user's.
  {
    key: 'search',
    main: '{scheme}://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'wiki',
    main: '{scheme}://www.reddit.com/r/{subreddit}/about.json',
    isBuildOnly: true,
    pointers: ['/data/community_icon', '/data/icon_img'],
  },
  {
    key: 'multireddit',
    main: '{scheme}://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  {
    key: 'submitted',
    main: '{scheme}://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
  {
    key: 'comments',
    main: '{scheme}://www.reddit.com/user/{username}/about.json',
    isBuildOnly: true,
    pointers: ['/data/icon_img', '/data/snoovatar_img'],
  },
])

export const reddit = defineIconUrls(icons)
