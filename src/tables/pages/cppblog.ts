import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['cppblog.com', 'www.cppblog.com'] }

// A category or favorites list page is named by digits, as /category/5356.html.
// A blog name carries no dot, so a dotted first segment is a file of the site.
export const checks = { username: dotlessRegex, categoryId: digitsRegex, favoriteId: digitsRegex }

// A category or favorites list page names its list before `.html`. Any other page under a blog
// is the blog's.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://www.cppblog.com/{username}/category/{categoryId}.html{/tail*}',
  },
  {
    key: 'favorite',
    main: '{scheme}://www.cppblog.com/{username}/favorite/{favoriteId}.html{/tail*}',
  },
  { key: 'blog', main: '{scheme}://www.cppblog.com/{username}{/tail*}' },
])

export const cppblog = definePageUrls(pages, { checks, lenient: { textCase: true } })
