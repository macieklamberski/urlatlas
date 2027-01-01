import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

// A segment with a dot in it is a file, as `/msgs/default.aspx`, never a group.
const isGroupPath = (path: string): boolean => {
  return !path.includes('.')
}

const checks = {
  forumId: digitsRegex,
  postId: digitsRegex,
  threadId: digitsRegex,
  blog: dotlessRegex,
}

// Community Server, the older product, ends each page in `.aspx` and names a forum and a post by
// number. Telligent Community names a forum, a blog and a gallery by slug, and puts the path of a
// group in front, as `/us/sage300/f/general`, which reads as the base.
const pages = urlRows([
  {
    key: 'thread',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/p/{threadId}/{postId}.aspx',
  },
  {
    key: 'thread',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/t/{threadId}.aspx',
  },
  {
    key: 'thread',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/thread/{postId}.aspx',
    aliases: [
      '{scheme}://{host}{/base*}/forums/{postId}/ShowThread.aspx',
      '{scheme}://{host}{/base*}/forums/rss.aspx?ForumID={forumId}&PostID={postId}',
    ],
  },
  {
    key: 'forum',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/{forumId}.aspx',
    aliases: ['{scheme}://{host}{/base*}/forums/rss.aspx?ForumID={forumId}'],
  },
  {
    key: 'forum',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/{forumId}/ShowForum.aspx',
  },
  {
    key: 'site',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/forums/',
    aliases: ['{scheme}://{host}{/base*}/forums/aggregaterss.aspx'],
  },
  {
    key: 'site',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/blogs/',
    aliases: ['{scheme}://{host}{/base*}/blogs/MainFeed.aspx'],
  },
  {
    key: 'blog',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/blogs/{blog}/default.aspx',
    aliases: ['{scheme}://{host}{/base*}/blogs/{blog}{/tail*}'],
  },
  {
    key: 'member',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/members/{user}/default.aspx',
    aliases: [
      '{scheme}://{host}{/base*}/members/{user}.aspx',
      '{scheme}://{host}{/base*}/members/{user}/activities/default.aspx',
      '{scheme}://{host}{/base*}/members/{user}/activities/rss.aspx',
    ],
  },
  {
    key: 'member',
    main: '{scheme}://{host}{/base*}/members/{user}',
    aliases: ['{scheme}://{host}{/base*}/members/{user}{/tail*}'],
  },
  {
    key: 'thread',
    main: '{scheme}://{host}{/base*}/f/{forum}/{threadId}/{slug}',
    aliases: ['{scheme}://{host}{/base*}/f/{forum}/{threadId}/{slug}{/tail*}'],
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/f/{forum}',
    aliases: ['{scheme}://{host}{/base*}/f/{forum}{/tail*}'],
  },
  // The list of the blogs of a group, whose own feed holds the posts of each.
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}/b',
    aliases: ['{scheme}://{host}{/base*}/b/mainfeed'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}/b/{blog}',
    aliases: ['{scheme}://{host}{/base*}/b/{blog}{/tail*}'],
  },
  {
    key: 'gallery',
    main: '{scheme}://{host}{/base*}/m/{gallery}',
    aliases: ['{scheme}://{host}{/base*}/m/{gallery}{/tail*}'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}{/base*}',
    aliases: [
      '{scheme}://{host}{/base*}/rss',
      '{scheme}://{host}{/base*}/f',
      '{scheme}://{host}{/base*}/m',
      '{scheme}://{host}{/base*}/members',
    ],
    checks: { base: isGroupPath },
  },
])

export const telligent = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
