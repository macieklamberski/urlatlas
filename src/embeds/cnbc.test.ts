import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { cnbc } from './cnbc.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
    'video',
    { account: 'gZWlPC', id: '7000344703' },
  ],
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global_syndication_partner_player_for_long_form_video_and_live_streams?playertype=synd&byGuid=7000344703',
    'video',
    {
      account: 'gZWlPC',
      player: 'cnbc_global_syndication_partner_player_for_long_form_video_and_live_streams',
      id: '7000344703',
    },
  ],
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?byGuid=7000344703',
    'video',
    { account: 'gZWlPC', player: 'cnbc_global', id: '7000344703' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://player.cnbc.com/P/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
    'video',
    { account: 'gZWlPC', id: '7000344703' },
  ],
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global/?playertype=synd&byGuid=7000344703',
    'video',
    { account: 'gZWlPC', id: '7000344703' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd',
  'https://player.cnbc.com/x/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
  'https://player.cnbc.com/p/gZWlPC?byGuid=7000344703',
  'https://player.cnbc.com/p/gZWlPC/cnbc_global/extra?byGuid=7000344703',
  'https://www.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
  'http://plus.cnbc.com/rssvideosearch/action/player/id/3000025230/code/cnbcplayershare',
  'https://evil.test/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000313539',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global_syndication_partner_player_for_long_form_video_and_live_streams?playertype=synd&byGuid=7000344703',
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
  ],
  [
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?byGuid=7000313539',
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000313539',
  ],
  [
    'http://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000313539&autoplay=true',
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000313539',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.cnbc.com/P/gZWlPC/cnbc_global/?playertype=synd&byGuid=7000344703',
    'https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000344703',
  ],
]

describe('cnbc', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(cnbc, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(cnbc.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(cnbc, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(cnbc, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(cnbc, [value, expected], true)
    })
  })
})
