import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['blogs.sapo.pt'] }

const feeds = defineFeedUrls(
  'sapo-blogs',
  [
    { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss' },
    { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom' },
    { key: 'tag', main: '{scheme}://{host}/data/rss?tag={tag}' },
    { key: 'comments', main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}' },
    {
      key: 'post-comments',
      main: 'https://blogs.sapo.pt/commentsrss.bml?blog={blog}&ditemid={postId}',
    },
  ],
  {
    hosts: { tenants: hosts.tenants },
  },
)

export const sapoBlogs = {
  hosts,
  feeds,
} satisfies Platform
