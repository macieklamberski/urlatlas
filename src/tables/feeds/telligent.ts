import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { forumId: digitsRegex, postId: digitsRegex }

// A community runs on its own domain, so its feeds are built here but not claimed. The path of a
// Telligent group is the base. The `aspx` rows are Community Server's, where only the page of a
// thread holds the number of its forum.
const feeds = feedRows([
  {
    key: 'thread',
    main: '{scheme}://{host}{/base*}/f/{forum}/{threadId}/{slug}/rss',
    aliases: ['{scheme}://{host}{/base*}/f/{forum}/{threadId}/{slug}/rss?ContentTypeId=0'],
  },
  { key: 'forum-posts', main: '{scheme}://{host}{/base*}/f/{forum}/rss?Threadless=1' },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/f/{forum}/rss',
    aliases: [
      '{scheme}://{host}{/base*}/f/{forum}/rss?Mode=0',
      '{scheme}://{host}{/base*}/f/{forum}/rss.aspx',
    ],
  },
  { key: 'blogs', main: '{scheme}://{host}{/base*}/b/mainfeed' },
  { key: 'blog-comments', main: '{scheme}://{host}{/base*}/b/{blog}/rsscomments' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/b/{blog}/rss', format: 'rss' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/b/{blog}/atom', format: 'atom' },
  { key: 'gallery', main: '{scheme}://{host}{/base*}/m/{gallery}/rss' },
  { key: 'member', main: '{scheme}://{host}{/base*}/members/{user}/activities/rss' },
  { key: 'site', main: '{scheme}://{host}{/base*}/rss' },
  {
    key: 'thread',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/rss.aspx?ForumID={forumId}&PostID={postId}',
  },
  {
    key: 'forum',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/rss.aspx?ForumID={forumId}',
    aliases: ['{scheme}://{host}{/base*}/forums/rss.aspx?ForumID={forumId}&Mode=0'],
  },
  {
    key: 'forums',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/aggregaterss.aspx?Mode=0',
  },
  { key: 'blogs', variant: 'aspx', main: '{scheme}://{host}{/base*}/blogs/MainFeed.aspx' },
  {
    key: 'blog-comments',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/blogs/{blog}/rsscomments.aspx',
  },
  {
    key: 'blog',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/blogs/{blog}/rss.aspx',
    format: 'rss',
  },
  {
    key: 'blog',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/blogs/{blog}/atom.aspx',
    format: 'atom',
  },
  {
    key: 'member',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/members/{user}/activities/rss.aspx',
  },
])

export const telligent = defineFeedUrls('telligent', feeds, {
  checks,
  lenient: { textCase: true },
})
