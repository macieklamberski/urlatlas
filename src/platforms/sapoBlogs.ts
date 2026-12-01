import type { UrlReadOptions } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform, withMethods } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'
import { readPlusAsSpace } from '../utils/values.js'

const hosts = { tenant: ['blogs.sapo.pt'] }

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  { key: 'tag', main: '{scheme}://{host}/data/rss?tag={tag}' },
  { key: 'comments', main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}' },
  {
    key: 'post-comments',
    main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}&ditemid={postId}',
  },
])

// A post page ends in its id, as /a-new-address-1234567 or /12345.html. A tag can hold a slash,
// and the later pages of its listing name it in the query of the home page.
const pages = pageRows([
  {
    key: 'post',
    main: '{scheme}://{host}/{slug}-{postId}',
    aliases: ['{scheme}://{host}/{postId}.html'],
    checks: { postId: digitsRegex },
  },
  { key: 'tag', main: '{scheme}://{host}/tag/{+tag}' },
  { key: 'tag', main: '{scheme}://{host}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

const pageTable = definePageUrls(pages, { hosts })

// A tag path writes a space as `+`, and the tag feed names the tag in the query.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['tag'])
}

export const sapoBlogsFeeds = defineFeedUrls('sapo-blogs', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const sapoBlogsPages = withMethods(pageTable, { readUrl: readPageUrl })

export const sapoBlogs = definePlatform({
  hosts,
  feeds: sapoBlogsFeeds,
  pages: sapoBlogsPages,
})
