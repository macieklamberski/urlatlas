import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['blogs.sapo.pt'] }

const feeds = [
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
  { key: 'tag', main: '{scheme}://{host}/data/rss?tag={tag}' },
  { key: 'comments', main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}' },
  {
    key: 'post-comments',
    main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}&ditemid={postId}',
  },
] as const

const pages = [] as const

export const sapoBlogs = {
  hosts,
  feeds: defineFeedUrls('sapo-blogs', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
