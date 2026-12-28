import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['blog.naver.com', 'm.blog.naver.com'] }

// A blog id carries no dot, so a file on the feed host such as /robots.txt is no blog's feed.
export const checks = { blogId: dotlessRegex }

// A script page such as /PostView.naver names the blog in its `blogId` query and shows a post, as
// /{blogId}/{logNo} does. /BlogList.naver names no blog.
const pages = urlRows([
  {
    key: 'post',
    main: '{scheme}://{host}/{script}{/tail*}?blogId={blogId}&logNo={logNo}',
    checks: { script: /^.*\.[\s\S]*$/, logNo: digitsRegex },
  },
  {
    key: 'post',
    main: '{scheme}://{host}/{script}{/tail*}?blogId={blogId}',
    checks: { script: /^.*\.[\s\S]*$/ },
  },
  {
    key: 'post',
    main: '{scheme}://{host}/{blogId}/{logNo}{/tail*}',
    aliases: ['{scheme}://{host}/{blogId}?logNo={logNo}'],
  },
  // The desktop blog page is a frameset with no og:image, while the mobile one carries the
  // profile image.
  { key: 'mobile-blog', main: '{scheme}://m.blog.naver.com/{blogId}' },
  { key: 'blog', main: '{scheme}://{host}/{blogId}' },
])

export const naverBlog = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
