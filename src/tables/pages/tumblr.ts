import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { alphanumericOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['tumblr.com', 'www.tumblr.com'], tenant: ['tumblr.com'] }

// A blog name is one host label of letters, digits and hyphens.
export const checks = { blog: alphanumericOrHyphenRegex }

// www.tumblr.com shows a blog at /{blog}, at the legacy /blog/view/{blog} and in the dashboard at
// /blog/{blog}, and its tagged posts at /{blog}/tagged/{tag}. A bare /blog/view is the login.
const pages = urlRows([
  { key: 'blog', main: '{scheme}://tumblr.com/blog/view/{blog}{/tail*}' },
  { key: 'app', main: '{scheme}://tumblr.com/blog/view', lenient: { trailingSlash: true } },
  { key: 'blog', main: '{scheme}://tumblr.com/blog/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://tumblr.com/{blog}/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://tumblr.com/{blog}{/tail*}' },
  { key: 'tag', main: '{scheme}://{blog}.tumblr.com/tagged/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.tumblr.com{/tail*}' },
])

export const tumblr = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
