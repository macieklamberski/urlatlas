import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A blog that does not exist carries a generic image off this host.
// A blog without a profile image, and a missing blog, show the site's share icon.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://ssl.pstatic.net/static/blog/icon/og_270x270.png' },
  { key: 'icon', main: '{scheme}://blogpfthumb-phinf.pstatic.net{/path*}{?type}' },
])

/** @deprecated Use `naverBlog` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const naverBlog = defineFaviconUrls('naver-blog', favicons)
