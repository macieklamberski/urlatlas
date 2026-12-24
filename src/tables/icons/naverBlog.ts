import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A blog that does not exist carries a generic image off this host.
// A blog without a profile image, and a missing blog, show the site's share icon.
const icons = iconRows([
  {
    key: 'blog',
    main: '{scheme}://ssl.pstatic.net/static/blog/icon/og_270x270.png',
    isPlaceholder: true,
  },
  { key: 'blog', main: '{scheme}://blogpfthumb-phinf.pstatic.net{/path*}{?type}' },
])

export const naverBlog = defineIconUrls(icons)
