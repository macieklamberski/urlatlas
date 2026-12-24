import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// DigitalPress hosts Ghost blogs under its own domain.
export const hosts = { tenant: ['ghost.io', 'digitalpress.blog'] }

// A private site serves its feed under a 30-character hex token in place of a collection name.
const privateTokenRegex = /^[\da-f]{30}$/i

const isCollection = (value: string): boolean => {
  return !privateTokenRegex.test(value)
}

export const checks = { collection: isCollection }

// Every other page of a site, a post included, is a page of the blog.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'author', main: '{scheme}://{host}/author/{author}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const ghost = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
