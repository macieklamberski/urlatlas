import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/lichess.js'

const feeds = feedRows([
  { key: 'blog', main: '{scheme}://lichess.org/@/{username}/blog.atom' },
  // The official blog is the blog of the user Lichess, built for a page that names no user. Its
  // short path redirects there.
  {
    key: 'blog',
    main: '{scheme}://lichess.org/@/Lichess/blog.atom',
    variant: 'official',
    aliases: ['{scheme}://lichess.org/blog.atom'],
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'community', main: '{scheme}://lichess.org/blog/community.atom?lang={language}' },
  { key: 'community', main: '{scheme}://lichess.org/blog/community.atom' },
])

export const lichess = defineFeedUrls('lichess', feeds, { checks })
