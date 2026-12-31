import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { ina } from './ina.js'

const embedCases: Array<EmbedCase> = [
  ['https://player.ina.fr/embed/I04224962', 'video', { id: 'I04224962' }],
  [
    'http://player.ina.fr/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460/259',
    'video',
    {
      scheme: 'http',
      id: 'I04224962',
      playerId: '1',
      playerKey: '1b0bd203fbcd702f9bc9b10ac3d0fc21',
      width: '460',
      height: '259',
    },
  ],
  [
    'https://player.ina.fr/player/embed/CPC7505456905/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/wide/1',
    'video',
    {
      scheme: 'https',
      id: 'CPC7505456905',
      playerId: '1',
      playerKey: '1b0bd203fbcd702f9bc9b10ac3d0fc21',
      width: 'wide',
      height: '1',
    },
  ],
  [
    'http://www.ina.fr/video/ticket/CPC89000193/1019544/f6d4ef1e5d2a7f5359b350d693da3394',
    'video',
    {
      scheme: 'http',
      id: 'CPC89000193',
      playerId: '1019544',
      playerKey: 'f6d4ef1e5d2a7f5359b350d693da3394',
    },
  ],
  [
    'http://www.ina.fr/player/embed/w/320/h/240/id_notice/I00017198/id_utilisateur/935300/hash/b048361c1bcc0386715136cebd84f8f1',
    'video',
    {
      scheme: 'http',
      width: '320',
      height: '240',
      id: 'I00017198',
      user: '935300',
      hash: 'b048361c1bcc0386715136cebd84f8f1',
    },
  ],
  ['https://www.ina.fr/video/I04224962', 'video', { scheme: 'https', id: 'I04224962' }],
  [
    'https://www.ina.fr/ina-eclaire-actu/video/i04224962/serge-gainsbourg-le-poinconneur-des-lilas',
    'video',
    { id: 'I04224962' },
  ],
  ['https://www.ina.fr/ina-eclaire-actu/video/i04224962', 'video', { id: 'I04224962' }],
  [
    'https://player.ina.fr/player/embed/00034548/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/560/315/0/148db8',
    'video',
    {
      scheme: 'https',
      id: '00034548',
      playerId: '1',
      playerKey: '1b0bd203fbcd702f9bc9b10ac3d0fc21',
      width: '560',
      height: '315',
    },
  ],
  [
    'http://www.ina.fr/video/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319/0',
    'video',
    {
      scheme: 'http',
      id: 'CPC82053053',
      playerId: '1019544',
      playerKey: 'f6d4ef1e5d2a7f5359b350d693da3394',
      width: '425',
      height: '319',
    },
  ],
  [
    'https://player.ina.fr/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21',
    'video',
    {
      scheme: 'https',
      id: 'I04224962',
      playerId: '1',
      playerKey: '1b0bd203fbcd702f9bc9b10ac3d0fc21',
    },
  ],
  [
    'https://www.ina.fr/video/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394',
    'video',
    {
      scheme: 'https',
      id: 'CPC82053053',
      playerId: '1019544',
      playerKey: 'f6d4ef1e5d2a7f5359b350d693da3394',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://player.ina.fr/embed/I04224962/', 'video', { id: 'I04224962' }],
  ['https://www.ina.fr/ina-eclaire-actu/video/i04224962/', 'video', { id: 'I04224962' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.ina.fr/ina-eclaire-actu/serge-gainsbourg-le-poinconneur-des-lilas',
  'https://www.ina.fr/ina-eclaire-actu/audio/i04224962/serge-gainsbourg-le-poinconneur-des-lilas',
  'https://player.ina.fr/EMBED/I04224962',
  'https://player.ina.fr/player/embed/I04224962',
  'https://player.ina.fr/player/embed/I04224962/1',
  'https://player.ina.fr/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460',
  'https://www.ina.fr/video/embed/CPC82053053/1019544',
  'https://player.ina.fr/player/watch/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460/259',
  'https://www.ina.fr/video/watch/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319',
  'https://www.ina.fr/audio/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319',
  'https://www.ina.fr/audio/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319/0',
  'https://www.ina.fr/video/watch/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319/0',
  'https://www.ina.fr/player/embed/x/player/embed/w/320/h/240/id_notice/I00017198/id_utilisateur/935300/hash/b048361c1bcc0386715136cebd84f8f1',
  'https://www.ina.fr/player/embed/w/320/h/240/id_notice/I00017198/id_utilisateur/935300/hash/b048361c1bcc0386715136cebd84f8f1/extra',
  'https://evil.test/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460/259',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://player.ina.fr/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460/259',
    'https://player.ina.fr/embed/I04224962',
  ],
  [
    'https://player.ina.fr/embed/I04224962?pid=1&key=1b0bd203fbcd702f9bc9b10ac3d0fc21&autoplay=1',
    'https://player.ina.fr/embed/I04224962',
  ],
  [
    'https://www.ina.fr/video/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319',
    'https://player.ina.fr/embed/CPC82053053',
  ],
  [
    'http://www.ina.fr/video/ticket/CPC89000193/1019544/f6d4ef1e5d2a7f5359b350d693da3394',
    'https://player.ina.fr/embed/CPC89000193',
  ],
  [
    'http://www.ina.fr/player/embed/w/320/h/240/id_notice/I00017198/id_utilisateur/935300/hash/b048361c1bcc0386715136cebd84f8f1',
    'https://player.ina.fr/embed/I00017198',
  ],
  ['https://www.ina.fr/video/2478477001020', 'https://player.ina.fr/embed/2478477001020'],
  ['https://www.ina.fr/video/i04224962', 'https://player.ina.fr/embed/I04224962'],
  ['https://player.ina.fr/embed/i04224962#t=30', 'https://player.ina.fr/embed/I04224962#t=30'],
  ['https://player.ina.fr/embed/s887587_001', 'https://player.ina.fr/embed/S887587_001'],
  [
    'https://www.ina.fr/ina-eclaire-actu/video/cpc82053053/rendons-hommage-a-victor-hugo-sans-bouger-les-oreilles',
    'https://player.ina.fr/embed/CPC82053053',
  ],
  [
    'https://player.ina.fr/player/embed/..%2Fother/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/460/259',
    'https://player.ina.fr/embed/..%2Fother',
  ],
  [
    'https://player.ina.fr/player/embed/00034548/1/1b0bd203fbcd702f9bc9b10ac3d0fc21/560/315/0/148db8',
    'https://player.ina.fr/embed/00034548',
  ],
  [
    'http://www.ina.fr/video/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394/425/319/0',
    'https://player.ina.fr/embed/CPC82053053',
  ],
  [
    'https://player.ina.fr/player/embed/I04224962/1/1b0bd203fbcd702f9bc9b10ac3d0fc21',
    'https://player.ina.fr/embed/I04224962',
  ],
  [
    'https://www.ina.fr/video/embed/CPC82053053/1019544/f6d4ef1e5d2a7f5359b350d693da3394',
    'https://player.ina.fr/embed/CPC82053053',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.ina.fr/embed/I04224962/', 'https://player.ina.fr/embed/I04224962'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.ina.fr/embed/I04224962', 'https://www.ina.fr/video/I04224962'],
  [
    'https://www.ina.fr/ina-eclaire-actu/video/i04224962/serge-gainsbourg-le-poinconneur-des-lilas',
    'https://www.ina.fr/video/I04224962',
  ],
]

describe('ina', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(ina, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(ina.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(ina, [value, expected], false)
  })

  it('should give the raw id of the current page in uppercase', () => {
    const value = 'https://www.ina.fr/ina-eclaire-actu/video/i04224962'
    const expected = { id: 'I04224962' }
    const rawValues = ina.readUrl(value)?.rawValues

    expect(rawValues).toEqual(expected)
  })

  it('should not read a player with a lowercase id as an exact match', () => {
    const value = 'https://player.ina.fr/embed/i04224962'
    const read = ina.readUrl(value)

    expect(read?.isExactMatch).toBe(false)
  })

  it('should build the player of a lowercase id with an uppercase one', () => {
    const value = { id: 'i04224962' }
    const expected = 'https://player.ina.fr/embed/I04224962'

    expect(ina.buildUrl('video', value)).toBe(expected)
  })

  it('should build every spelling of a lowercase id with an uppercase one', () => {
    const value = {
      id: 'i04224962',
      scheme: 'https',
    }
    const expected = ['https://player.ina.fr/embed/I04224962', 'https://www.ina.fr/video/I04224962']

    expect(ina.buildUrls('video', value)).toEqual(expected)
  })

  it('should read the current page with an uppercase id', () => {
    const value =
      'https://www.ina.fr/ina-eclaire-actu/video/i04224962/serge-gainsbourg-le-poinconneur-des-lilas'
    const expected = {
      scheme: 'https',
      id: 'I04224962',
      slug: 'serge-gainsbourg-le-poinconneur-des-lilas',
    }
    const values = ina.readPageUrl(value)?.values

    expect(values).toEqual(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(ina.getPageUrl(value)).toBe(expected)
  })

  it('should build the page of a lowercase id with an uppercase one', () => {
    const expected = 'https://www.ina.fr/video/I04224962'

    expect(ina.buildPageUrl('video', { id: 'i04224962' })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(ina, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(ina, [value, expected], true)
    })
  })
})
