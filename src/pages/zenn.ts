import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['zenn.dev', 'www.zenn.dev'] }

// A second segment under a user is one of their articles, books or scraps.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://zenn.dev/topics/{topic}{/tail*}',
    aliases: ['{scheme}://zenn.dev/topics/{topic}/feed'],
  },
  {
    key: 'publication',
    main: '{scheme}://zenn.dev/p/{publication}{/tail*}',
    aliases: ['{scheme}://zenn.dev/p/{publication}/feed'],
  },
  // Zenn's own scraps section, as `/scraps/new`, names no user. A scrap sits under its author, as
  // `/{username}/scraps/{id}`.
  { key: 'scraps', main: '{scheme}://zenn.dev/scraps/{route}{/tail*}' },
  {
    key: 'home',
    main: '{scheme}://zenn.dev',
    aliases: ['{scheme}://zenn.dev/feed'],
  },
  {
    key: 'user',
    main: '{scheme}://zenn.dev/{username}',
    aliases: ['{scheme}://zenn.dev/{username}/feed', '{scheme}://zenn.dev/{username}/feed?all=1'],
  },
  { key: 'post', main: '{scheme}://zenn.dev/{username}{/tail*}' },
])

export const zenn = definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } })
