import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['blog.jinbo.net'] }

// A dotted first segment, as favicon.ico, is a file at the root. A post page is
// /{username}/{postId}. A category named by text answers an empty feed under another category's
// title, so only a numbered one is a category page.
const pages = urlRows([
  {
    key: 'category',
    main: '{scheme}://{host}/{username}/category/{categoryId}{/tail*}',
    checks: { username: dotlessRegex, categoryId: digitsRegex },
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/{username}/tag/{tag}{/tail*}',
    checks: { username: dotlessRegex },
  },
  {
    key: 'post',
    main: '{scheme}://{host}/{username}/{postId}{/tail*}',
    checks: { username: dotlessRegex, postId: digitsRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/{username}{/tail*}', checks: { username: dotlessRegex } },
])

export const jinbo = definePageUrls(pages, { hosts, lenient: { hostWww: false, textCase: true } })
