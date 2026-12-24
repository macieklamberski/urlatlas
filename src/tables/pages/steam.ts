import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// `www.steamcommunity.com` answers 301 to the same page on the apex.
export const hosts = {
  exact: ['store.steampowered.com', 'steamcommunity.com', 'www.steamcommunity.com'],
}

// A store app or clan id is digits: /feeds/news/app/{word}/ answers 404 and
// /feeds/news/group/{word} an empty feed. The community feed takes a game's name too, as
// /games/CSGO/rss.
export const checks = { appId: digitsRegex, clanId: digitsRegex }

// Both hosts serve an app's page, and the store's own listings belong to a store page alone. An
// age-gated store page redirects to /agecheck/app/{id}, and the store front links /newshub, which
// redirects to /news.
const pages = urlRows([
  {
    key: 'storeApp',
    main: '{scheme}://store.steampowered.com/app/{appId}{/tail*}',
    aliases: [
      '{scheme}://store.steampowered.com/agecheck/app/{appId}{/tail*}',
      '{scheme}://store.steampowered.com/news/app/{appId}{/tail*}',
      '{scheme}://store.steampowered.com/newshub/app/{appId}{/tail*}',
    ],
  },
  {
    key: 'app',
    main: '{scheme}://{host}/app/{appId}{/tail*}',
    aliases: [
      '{scheme}://{host}/agecheck/app/{appId}{/tail*}',
      '{scheme}://{host}/news/app/{appId}{/tail*}',
      '{scheme}://{host}/newshub/app/{appId}{/tail*}',
    ],
  },
  { key: 'group', main: '{scheme}://steamcommunity.com/groups/{group}{/tail*}' },
  { key: 'groupNews', main: '{scheme}://store.steampowered.com/news/group/{clanId}{/tail*}' },
  {
    key: 'collection',
    main: '{scheme}://store.steampowered.com/news/collection/{collection}{/tail*}',
  },
  {
    key: 'news',
    main: '{scheme}://store.steampowered.com',
    aliases: [
      '{scheme}://store.steampowered.com/news{/tail*}',
      '{scheme}://store.steampowered.com/newshub{/tail*}',
    ],
  },
])

export const steam = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
