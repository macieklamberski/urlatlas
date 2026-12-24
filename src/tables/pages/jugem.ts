import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['jugem.cc', 'jugem.jp'] }

// A theme category is `c` and digits, as `c1`.
const themeCategoryRegex = /^c\d+$/

export const checks = {
  category: themeCategoryRegex,
  theme: digitsRegex,
  postId: digitsRegex,
  categoryId: digitsRegex,
  month: digitsRegex,
}

// A portal theme page, /theme/c{n}/{id}, lists posts from many blogs under one theme. Any other
// host under the domains is a blog's, and the apex and `www` are the portal's. A blog on a custom
// domain is known only by its markers, so the last row reads it only on any host.
const pages = urlRows([
  { key: 'theme', main: '{scheme}://jugem.jp/theme/{category}/{theme}{/tail*}' },
  // Every blog template loads its favicon or scripts from imaging.jugem.jp.
  { key: 'asset', main: '{scheme}://imaging.jugem.jp{/tail*}' },
  // A template loads the cookie script by the relative `./template/js/cookie.js`, which a blog
  // answers at its root with a redirect to imaging.jugem.jp, on a custom domain too.
  { key: 'asset', main: '{scheme}://{host}/template/js/cookie.js' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}?eid={postId}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}?cid={categoryId}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}?month={month}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'portal', main: '{scheme}://jugem.jp{/tail*}', aliases: ['{scheme}://jugem.cc{/tail*}'] },
  { key: 'blog', main: '{scheme}://{host}{/tail*}?eid={postId}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}?cid={categoryId}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}?month={month}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const jugem = definePageUrls(pages, { hosts, checks })
