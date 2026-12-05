import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { corriere } from './corriere.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'video',
    { id: '885087cc-33c7-11ea-bebf-10b7ce31a40c' },
  ],
  ['https://video.corriere.it/video-embed/184654', 'video', { id: '184654' }],
  [
    'https://video.corriere.it/x/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'video',
    { id: '885087cc-33c7-11ea-bebf-10b7ce31a40c' },
  ],
  [
    'http://static2.video.corriereobjects.it/widget/content/video/rss/video_05d9c16e-9e60-11e1-b8e5-2081876c6256.rss',
    'video',
    {
      scheme: 'http',
      host: 'static2.video.corriereobjects.it',
      id: '05d9c16e-9e60-11e1-b8e5-2081876c6256',
    },
  ],
  [
    'https://video.corriere.it/cronaca/fotosintesi-beppe-severgnini/a-cosa-servono-giornalisti/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'video',
    {
      path: ['cronaca', 'fotosintesi-beppe-severgnini', 'a-cosa-servono-giornalisti'],
      id: '885087cc-33c7-11ea-bebf-10b7ce31a40c',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://video.corriere.it/VIDEO-EMBED/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'video',
    { id: '885087cc-33c7-11ea-bebf-10b7ce31a40c' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://video.corriere.it/cronaca',
  'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c/extra/x',
  'https://video.corriere.it/widget/content/adv.xml',
  'http://static2.video.corriereobjects.it/widget/content/video/rss/old_video_184654.rss',
  'http://static2.video.corriereobjects.it/widget/content/video/rss/video_184654.rss.bak',
  'https://video.corrieredelmezzogiorno.corriere.it/video-embed/68cff9f4-e814-11e4-a298-5bf537ea878f',
  'https://evil.test/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c?fbclid=IwAR0x&playerType=embed&tipo_video=embed_norcs',
    'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c',
  ],
  [
    'http://video.corriere.it/video-embed/0a11a540-b19f-11e3-a9ed-41701ef78e4b',
    'https://video.corriere.it/video-embed/0a11a540-b19f-11e3-a9ed-41701ef78e4b',
  ],
  [
    'http://static2.video.corriereobjects.it/widget/content/video/rss/video_184654.rss',
    'https://video.corriere.it/video-embed/184654',
  ],
  [
    'https://video.corriere.it/cronaca/fotosintesi-beppe-severgnini/a-cosa-servono-giornalisti/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://video.corriere.it/VIDEO-EMBED/885087cc-33c7-11ea-bebf-10b7ce31a40c',
    'https://video.corriere.it/video-embed/885087cc-33c7-11ea-bebf-10b7ce31a40c',
  ],
]

describe('corriere', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(corriere, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(corriere.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(corriere, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(corriere, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(corriere, [value, expected], true)
    })
  })
})
