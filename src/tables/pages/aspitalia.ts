import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { forumId: digitsRegex }

const pages = urlRows([
  { key: 'thread', main: '{scheme}://forum.aspitalia.com/forum/post/{threadId}/{slug}.aspx' },
  { key: 'forum', main: '{scheme}://forum.aspitalia.com/forum/{forumId}/{slug}.aspx' },
])

export const aspitalia = definePageUrls(pages, { checks, lenient: { textCase: true } })
