import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

// A second segment under a user is one of their articles, books or scraps.
const pages = urlRows([
  { key: 'topic', main: 'https://zenn.dev/topics/{topic}{/tail*}' },
  { key: 'publication', main: 'https://zenn.dev/p/{publication}{/tail*}' },
  // Zenn's own scraps section, as `/scraps/new`, names no user. A scrap sits under its author, as
  // `/{username}/scraps/{id}`.
  { key: 'scraps', main: 'https://zenn.dev/scraps/{route}{/tail*}' },
  { key: 'home', main: 'https://zenn.dev' },
  { key: 'user', main: 'https://zenn.dev/{username}' },
  { key: 'post', main: 'https://zenn.dev/{username}{/tail*}' },
])

export const zenn = definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } })
