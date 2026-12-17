import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

export const hosts = { exact: ['artstation.com', 'www.artstation.com'], tenant: ['artstation.com'] }

// A username carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

// The home page lists the site's artwork, and a single artwork at `/artwork/{id}` names its artist
// only in the page.
const pages = urlRows([
  { key: 'project', main: 'https://artstation.com/artwork/{artworkId}{/tail*}' },
  { key: 'artwork', main: 'https://artstation.com/artwork' },
  { key: 'artwork', main: 'https://artstation.com' },
  { key: 'profile', main: 'https://{username}.artstation.com{/tail*}' },
  { key: 'profile', main: 'https://artstation.com/{username}{/tail*}' },
])

export const artstation = definePageUrls(pages, {
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
