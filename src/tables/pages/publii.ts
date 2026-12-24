import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A site links its media by absolute URL under its root, as
// `https://example.com/blog/media/posts/12/cover.jpg`.
const pages = urlRows([
  { key: 'media', main: '{scheme}://{host}{/base*}/media/website{/tail*}' },
  {
    key: 'media',
    main: '{scheme}://{host}{/base*}/media/posts/{postId}{/tail*}',
    checks: { postId: digitsRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const publii = definePageUrls(pages, { lenient: { textCase: true } })
