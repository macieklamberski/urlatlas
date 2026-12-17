import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { noLeadingAtRegex } from '../utils/urls.js'

export const hosts = { exact: ['medium.com', 'www.medium.com'], tenant: ['medium.com'] }

// A subdomain is a user's or a publication's own host. A tagged page narrows a publication or a
// subdomain to one tag. The route words take any letter case: `/Tag/javascript` serves the tag
// page, whose canonical URL is `/tag/javascript`.
const pages = urlRows([
  { key: 'user', main: '{scheme}://medium.com/@{username}{/tail*}' },
  { key: 'tag', main: '{scheme}://medium.com/tag/{tag}{/tail*}' },
  // `/p/{id}` is a post's short link and `/m/` holds Medium's own routes, as `/m/signin`, so
  // neither names a publication.
  { key: 'post', main: '{scheme}://medium.com/p/{id}{/tail*}' },
  { key: 'app', main: '{scheme}://medium.com/m{/tail*}' },
  {
    key: 'publication',
    main: '{scheme}://medium.com/{publication}/tagged/{tag}{/tail*}',
    checks: { publication: noLeadingAtRegex },
  },
  {
    key: 'publication',
    main: '{scheme}://medium.com/{publication}{/tail*}',
    checks: { publication: noLeadingAtRegex },
  },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}/tagged/{tag}{/tail*}' },
  { key: 'subdomain', main: '{scheme}://{subdomain}.{domain}{/tail*}' },
])

export const medium = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  lenient: { textCase: true },
})
