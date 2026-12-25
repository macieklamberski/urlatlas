import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { steam } from './steam.js'

const pageCases: Array<PageCase> = [
  ['https://store.steampowered.com/app/730/Counter_Strike_2/', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/app/730', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/agecheck/app/730/', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/news/app/730', 'storeApp', { appId: '730' }],
  ['https://store.steampowered.com/newshub/app/730', 'storeApp', { appId: '730' }],
  [
    'https://steamcommunity.com/app/730',
    'app',
    { host: 'steamcommunity.com', appId: '730', scheme: 'https' },
  ],
  ['https://Store.SteamPowered.com/app/730', 'storeApp', { appId: '730' }],
  ['https://steamcommunity.com/groups/Valve/', 'group', { group: 'Valve' }],
  ['https://steamcommunity.com/groups/Valve', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/news/group/12345', 'groupNews', { clanId: '12345' }],
  ['https://store.steampowered.com/news/collection/steam/', 'collection', { collection: 'steam' }],
  ['https://store.steampowered.com/news/group/example', 'news', {}],
  ['https://store.steampowered.com/', 'news', {}],
  ['https://store.steampowered.com/newshub/', 'news', {}],
  ['https://store.steampowered.com/news/', 'news', {}],
  ['https://store.steampowered.com/news/group/12345/', 'groupNews', { clanId: '12345' }],
  ['https://store.steampowered.com/news/collection/steam', 'collection', { collection: 'steam' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.steamcommunity.com/groups/Valve', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/news/App/730', 'storeApp', { appId: '730' }],
  ['https://steamcommunity.com/Groups/Valve/', 'group', { group: 'Valve' }],
  ['https://store.steampowered.com/News/', 'news', {}],
]

const refusedPageValues: Array<string> = [
  'https://store.steampowered.com/groups/Valve',
  'https://store.steampowered.com/app/portal',
  'https://store.steampowered.com/app/620x',
  'https://steamcommunity.com/',
  'https://example.com/app/730',
  'https://store.steampowered.com/about/',
  'https://store.steampowered.com/feeds/newshub/app/12345',
  'https://store.steampowered.com/feeds/newshub/app/12345?cc=FR&l=french',
  'https://store.steampowered.com/feeds/news/app/example/',
]

describe('steam', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(steam, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(steam.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.steamcommunity.com/Groups/Valve'
    const page = steam.readUrl(value)

    expect(page?.key).toBe('group')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(steam, [value, key, params], true)
    })
  })
})
