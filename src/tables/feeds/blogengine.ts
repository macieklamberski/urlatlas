import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A blog runs on its own domain, so its feeds are built here but not claimed. The plain address
// serves RSS or Atom as the blog is set up, so it is no spelling of either format. The `aspx` rows
// are those of a blog that keeps the file ending in its links, where the address without it answers
// 404. A build-only row is the one a caller that names no format or variant gets.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/syndication.axd?category={categoryId}',
    aliases: [
      '{scheme}://{host}{/base*}/category/syndication.axd?category={categoryId}',
      '{scheme}://{host}{/base*}/category/feed/syndication.axd?category={categoryId}',
    ],
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category/feed/{category}',
    isBuildOnly: true,
  },
  {
    key: 'category',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/category/feed/{category}.aspx',
  },
  { key: 'category', main: '{scheme}://{host}{/base*}/category/feed/{category}' },
  { key: 'tag', main: '{scheme}://{host}{/base*}/syndication.axd?tag={tag}' },
  { key: 'author', main: '{scheme}://{host}{/base*}/syndication.axd?author={author}' },
  { key: 'post-comments', main: '{scheme}://{host}{/base*}/syndication.axd?post={postId}' },
  {
    key: 'post-comments',
    main: '{scheme}://{host}{/base*}/post/feed{/post*}',
    isBuildOnly: true,
  },
  {
    key: 'post-comments',
    variant: 'aspx',
    main: '{scheme}://{host}{/base*}/post/feed{/post*}.aspx',
  },
  { key: 'post-comments', main: '{scheme}://{host}{/base*}/post/feed{/post*}' },
  {
    key: 'comments',
    main: '{scheme}://{host}{/base*}/syndication.axd?comments=true',
    aliases: ['{scheme}://{host}{/base*}/syndication.axd?comments=show'],
  },
  { key: 'posts', main: '{scheme}://{host}{/base*}/syndication.axd', isBuildOnly: true },
  { key: 'posts', main: '{scheme}://{host}{/base*}/syndication.axd?format=rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/syndication.axd?format=atom', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}{/base*}/syndication.axd' },
])

export const blogengine = defineFeedUrls('blogengine', feeds, { lenient: { textCase: true } })
