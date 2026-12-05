import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.naver.com', 'm.blog.naver.com'] }

// A blog id carries no dot, so a file on the feed host such as /robots.txt is no blog's feed.
const checks = { blogId: dotlessRegex }

// The feed host serves feeds only, so it stays out of `hosts` and its pages are not read as blogs.
// The bare path and the old `blogRss.nhn` script serve the same items as `.xml`, and each serves
// RSS 1.0 under `rss=1.0` and Atom under `atom=0.3`. The `.xml` path is the one blog pages link.
const feeds = feedRows([
  {
    key: 'blog',
    main: 'https://rss.blog.naver.com/{blogId}.xml',
    format: 'rss',
    aliases: [
      'https://rss.blog.naver.com/{blogId}',
      'https://rss.blog.naver.com/rss/blogRss.nhn?blogId={blogId}',
    ],
  },
  {
    key: 'blog',
    main: 'https://rss.blog.naver.com/{blogId}.xml?rss=1.0',
    format: 'rdf',
    aliases: [
      'https://rss.blog.naver.com/{blogId}?rss=1.0',
      'https://rss.blog.naver.com/rss/blogRss.nhn?blogId={blogId}&rss=1.0',
    ],
  },
  {
    key: 'blog',
    main: 'https://rss.blog.naver.com/{blogId}.xml?atom=0.3',
    format: 'atom',
    aliases: [
      'https://rss.blog.naver.com/{blogId}?atom=0.3',
      'https://rss.blog.naver.com/rss/blogRss.nhn?atom=0.3&blogId={blogId}',
    ],
  },
])

// A script page such as /PostView.naver names the blog in its `blogId` query and shows a post, as
// /{blogId}/{logNo} does. /BlogList.naver names no blog.
const pages = pageRows([
  {
    key: 'post',
    main: '{scheme}://{host}/{script}{/tail*}?blogId={blogId}',
    checks: { script: /^.*\..*$/ },
  },
  { key: 'post', main: '{scheme}://{host}/{blogId}/{logNo}{/tail*}' },
  // The desktop blog page is a frameset with no og:image, while the mobile one carries the
  // profile image.
  { key: 'mobile-blog', main: 'https://m.blog.naver.com/{blogId}' },
  { key: 'blog', main: '{scheme}://{host}/{blogId}' },
])

// A blog that does not exist carries a generic image off this host.
// A blog without a profile image, and a missing blog, show the site's share icon.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://ssl.pstatic.net/static/blog/icon/og_270x270.png' },
  { key: 'icon', main: 'https://blogpfthumb-phinf.pstatic.net{/path*}{?type}' },
])

export const naverBlog = definePlatform({
  hosts,
  feeds: defineFeedUrls('naver-blog', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { textCase: true, trailingSlash: true } }),
  favicons: defineFaviconUrls('naver-blog', favicons),
})
