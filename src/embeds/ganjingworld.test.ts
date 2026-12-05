import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { ganjingworld } from './ganjingworld.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.ganjingworld.com/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
    'video',
    { id: '1fv8993v57oI3UiHioRJzFV1L1cq1c' },
  ],
  [
    'https://ganjing.com/embed/1fces8rds302s3r8592ibpeNH1lm1c',
    'video',
    { scheme: 'https', host: 'ganjing.com', id: '1fces8rds302s3r8592ibpeNH1lm1c' },
  ],
  [
    'https://ganjingworld.com/video/1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
    'video',
    { scheme: 'https', host: 'ganjingworld.com', id: '1fsgbpm9oun2BkUb1UnIp8fuS1ll1c' },
  ],
  ['https://www.ganjingworld.com/embed/Vvuz8d7kgQ5aw', 'video', { id: 'Vvuz8d7kgQ5aw' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.ganjingworld.com/zh-CN/embed/1ilf5kdso911p2vxVOvfx6VqW1ld1c',
    'video',
    {
      scheme: 'https',
      host: 'www.ganjingworld.com',
      locale: 'zh-CN',
      id: '1ilf5kdso911p2vxVOvfx6VqW1ld1c',
    },
  ],
  [
    'https://www.ganjing.com/vi-VN/embed/1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
    'video',
    {
      scheme: 'https',
      host: 'ganjing.com',
      locale: 'vi-VN',
      id: '1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
    },
  ],
  [
    'https://ganjingworld.com/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c/',
    'video',
    { id: '1fv8993v57oI3UiHioRJzFV1L1cq1c' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.ganjingworld.com/embed/',
  'https://www.ganjingworld.com/embed/..%2Fx',
  'https://www.ganjingworld.com/live/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  'https://www.ganjingworld.com/xx-YY/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  'https://www.ganjingworld.com/=zh-CN/embed/1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
  'https://www.ganjingworld.com/s/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  'https://www.ganjingworld.com/channel/1f5unl3bhmi3zNhqUE0JLJDIt1gl0c',
  'https://www.ganjingworld.com/vi-VN/channel/1f5unl3bhmi3zNhqUE0JLJDIt1gl0c',
  'https://www.ganjingworld.com/EMBED/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  'https://evil.test/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  'https://ganjingworld.com.evil.test/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ganjing.com/embed/1fces8rds302s3r8592ibpeNH1lm1c',
    'https://www.ganjingworld.com/embed/1fces8rds302s3r8592ibpeNH1lm1c',
  ],
  [
    'https://ganjingworld.com/video/1fv8993v57oI3UiHioRJzFV1L1cq1c',
    'https://www.ganjingworld.com/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  ],
  [
    'https://www.ganjingworld.com/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c?autoplay=1',
    'https://www.ganjingworld.com/embed/1fv8993v57oI3UiHioRJzFV1L1cq1c',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.ganjingworld.com/zh-CN/embed/1ilf5kdso911p2vxVOvfx6VqW1ld1c?utm_source=bannedbook.org',
    'https://www.ganjingworld.com/embed/1ilf5kdso911p2vxVOvfx6VqW1ld1c',
  ],
  [
    'https://www.ganjing.com/vi-VN/embed/1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
    'https://www.ganjingworld.com/embed/1fsgbpm9oun2BkUb1UnIp8fuS1ll1c',
  ],
]

describe('ganjingworld', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(ganjingworld, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(ganjingworld.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ganjingworld, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(ganjingworld, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ganjingworld, [value, expected], true)
    })
  })
})
