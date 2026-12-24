import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A topic and a category are named by their id, digits, under the forum root. Every other page is
// the forum's.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/category/{categoryId}/topic/{topicId}{/tail*}',
    checks: { categoryId: digitsRegex, topicId: digitsRegex },
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/topic/{topicId}{/tail*}',
    checks: { topicId: digitsRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}{/base*}/category/{categoryId}{/tail*}',
    checks: { categoryId: digitsRegex },
  },
  { key: 'forum', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const nodebb = definePageUrls(pages, { lenient: { textCase: true } })
