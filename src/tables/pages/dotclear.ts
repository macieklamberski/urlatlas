import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A category can sit in another one, as `/category/Dotclear/Plugins`. The feed of one post names
// it by a number that only the markup of its page holds, so it reads as the blog.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category{/category*}',
    aliases: [
      '{scheme}://{host}{/base*}/category{/category*}/page/{pageNumber}',
      '{scheme}://{host}{/base*}/feed/category{/category*}/atom',
      '{scheme}://{host}{/base*}/feed/category{/category*}/rss2',
      '{scheme}://{host}{/base*}/feed/category{/category*}/atom/comments',
      '{scheme}://{host}{/base*}/feed/category{/category*}/rss2/comments',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/tag/{tag}',
    aliases: [
      '{scheme}://{host}{/base*}/tag/{tag}/page/{pageNumber}',
      '{scheme}://{host}{/base*}/feed/tag/{tag}/atom',
      '{scheme}://{host}{/base*}/feed/tag/{tag}/rss2',
      '{scheme}://{host}{/base*}/feed/tag/{tag}/atom/comments',
      '{scheme}://{host}{/base*}/feed/tag/{tag}/rss2/comments',
    ],
  },
  {
    key: 'series',
    main: '{scheme}://{host}{/base*}/serie/{series}',
    aliases: [
      '{scheme}://{host}{/base*}/feed/serie/{series}/atom',
      '{scheme}://{host}{/base*}/feed/serie/{series}/rss2',
      '{scheme}://{host}{/base*}/feed/serie/{series}/atom/comments',
      '{scheme}://{host}{/base*}/feed/serie/{series}/rss2/comments',
    ],
  },
  { key: 'blog', main: '{scheme}://{host}{/base*}/post{/path*}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/pages{/path*}' },
  { key: 'blog', main: '{scheme}://{host}{/base*}/archive{/path*}' },
  {
    key: 'blog',
    main: '{scheme}://{host}{/base*}',
    aliases: [
      '{scheme}://{host}{/base*}/page/{pageNumber}',
      '{scheme}://{host}{/base*}/tags',
      '{scheme}://{host}{/base*}/series',
      '{scheme}://{host}{/base*}/feed/atom',
      '{scheme}://{host}{/base*}/feed/rss2',
      '{scheme}://{host}{/base*}/feed/{language}/atom',
      '{scheme}://{host}{/base*}/feed/{language}/rss2',
      '{scheme}://{host}{/base*}/feed/atom/comments',
      '{scheme}://{host}{/base*}/feed/rss2/comments',
      '{scheme}://{host}{/base*}/feed/atom/comments/{postId}',
      '{scheme}://{host}{/base*}/feed/rss2/comments/{postId}',
    ],
  },
])

export const dotclear = definePageUrls(pages, {
  checks: { pageNumber: digitsRegex, postId: digitsRegex },
  lenient: { trailingSlash: true },
})
