import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex, getBrandDomainCheck } from '../../utils/urls.js'

// blogspot.com and Blogger's country domains like .co.uk, .com.br and .de, which redirect to
// blogspot.com and still serve feeds.
export const hosts = { tenant: [getBrandDomainCheck('blogspot')] }

// A post path names its year and month in digits.
const checks = { year: digitsRegex, month: digitsRegex }

// What holds for a feed's host holds for every page of the blog.
const sites = urlRows([
  {
    key: 'blog',
    main: '{scheme}://{blog}.blogspot.com/{+rest}',
    aliases: ['{scheme}://{blog}.{domain}/{+rest}'],
  },
  { key: 'blog', main: '{scheme}://{blog}.blogspot.com', aliases: ['{scheme}://{blog}.{domain}'] },
])

// A blog's host names it in its label. A blog on its own domain serves the same label and post
// paths, so those read on any host.
const pages = urlRows([
  // Blogger loads its widget script from this path on blogspot.com and custom domains alike,
  // whatever the theme.
  { key: 'asset', main: '{scheme}://www.blogger.com/static/v1/widgets{/tail*}' },
  { key: 'label', main: '{scheme}://{blog}.{domain}/search/label/{label}{/tail*}' },
  { key: 'post', main: '{scheme}://{blog}.{domain}/{year}/{month}/{slug}.html' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
  { key: 'label', main: '{scheme}://{host}/search/label/{label}{/tail*}' },
  { key: 'post', main: '{scheme}://{host}/{year}/{month}/{slug}.html' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const blogspotSites = defineTable(sites, {
  hosts,
  lenient: { slashRun: true, hostWww: true, tenantWww: true },
})

export const blogspot = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true },
})
