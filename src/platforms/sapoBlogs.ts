import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['blogs.sapo.pt'] }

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
  { key: 'tag', main: '{scheme}://{host}/tag/{tag*}' },
  { key: 'tag', main: '{scheme}://{host}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const sapoBlogs = {
  hosts,
  feeds: defineFeedUrls('sapo-blogs', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
