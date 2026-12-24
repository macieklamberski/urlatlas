import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['write.as', 'www.write.as', 'read.write.as'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

// The reader host lists the public posts of every blog.
const pages = urlRows([
  {
    key: 'reader',
    main: '{scheme}://read.write.as{/tail*}',
    aliases: ['{scheme}://read.write.as/feed/'],
  },
  { key: 'tag', main: '{scheme}://write.as/{username}/tag:{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://write.as/{username}{/tail*}' },
])

export const writeas = definePageUrls(pages, { checks, lenient: { textCase: true } })
