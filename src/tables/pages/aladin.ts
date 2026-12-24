import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['blog.aladin.co.kr'] }

// A username carries no dot: a dotted segment such as ScriptResource.axd is a file of the site.
export const checks = { username: dotlessRegex, categoryId: digitsRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{categoryId}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const aladin = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { hostWww: false, textCase: true },
})
