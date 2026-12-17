import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = {
  exact: ['comicfury.com', 'www.comicfury.com'],
  tenant: ['thecomicseries.com', 'thecomicstrip.org', 'the-comic.org', 'webcomic.ws', 'cfw.me'],
}

// A comic name is letters, digits and hyphens.
const comicRegex = /^[A-Za-z0-9-]+$/

// A comic's host names the comic in its first label.
const isComicHost = (host: string): boolean => {
  return comicRegex.test(host.split('.')[0])
}

export const checks = { comic: comicRegex, host: isComicHost }

// On the apex a comic's profile names it in the `url` query, and its reader in the path.
const pages = urlRows([
  { key: 'profile', main: '{scheme}://comicfury.com/comicprofile.php?url={comic}' },
  { key: 'reader', main: '{scheme}://comicfury.com/read/{comic}{/tail*}' },
  { key: 'comic', main: '{scheme}://{comic}.{domain}{/tail*}' },
])

export const comicfury = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
