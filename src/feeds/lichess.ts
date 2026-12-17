import { checks } from '../pages/lichess.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://lichess.org/@/{username}/blog.atom',
    aliases: ['{scheme}://lichess.org/blog.atom'],
  },
  // The official blog is the blog of the user Lichess, built for a page that names no user.
  {
    key: 'blog',
    main: '{scheme}://lichess.org/@/Lichess/blog.atom',
    variant: 'official',
    isBuildOnly: true,
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: '{scheme}://lichess.org/blog/community.atom?lang={language}' },
  { key: 'community', main: '{scheme}://lichess.org/blog/community.atom' },
])

export const lichess = defineFeedUrls('lichess', feeds, { checks })
