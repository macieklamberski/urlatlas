import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['dreamwidth.org'] }

// A journal name carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

// The site's own host names a journal in the path, under /users/ or /~. Any other host is a
// journal's. A tag page names its tag after the journal.
const pages = urlRows([
  {
    key: 'journal',
    main: '{scheme}://www.dreamwidth.org/users/{username}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://www.dreamwidth.org/~{username}/tag/{tag}{/tail*}'],
  },
  {
    key: 'journal',
    main: '{scheme}://www.dreamwidth.org/users/{username}{/tail*}',
    aliases: ['{scheme}://www.dreamwidth.org/~{username}{/tail*}'],
  },
  { key: 'journal', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://{host}{/tail*}?tag={tag}' },
  { key: 'journal', main: '{scheme}://{host}{/tail*}' },
])

export const dreamwidth = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
