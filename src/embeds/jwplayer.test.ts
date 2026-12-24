import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { jwplayer } from './jwplayer.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html',
    'media',
    { mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
  ['https://cdn.jwplayer.com/players/pMReMeXT.html', 'media', { mediaId: 'pMReMeXT' }],
  [
    'https://content.jwplatform.com/players/pMReMeXT-U4CTA3JQ.html',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
  [
    'https://content.jwplatform.com/players/3yxeA1jN-owKqLLyJ.js',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: '3yxeA1jN', playerId: 'owKqLLyJ' },
  ],
  [
    'https://cdn.jwplayer.com/previews/XtkmEUkk-mFslriqe',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'XtkmEUkk', playerId: 'mFslriqe' },
  ],
  [
    'https://content.jwplatform.com/previews/pMReMeXT',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'pMReMeXT' },
  ],
  [
    'https://cdn.jwplayer.com/players/H4GXr873-.html',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'H4GXr873' },
  ],
  [
    'https://cdn.jwplayer.com/v2/media/m6LgPTlO',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'm6LgPTlO' },
  ],
  [
    'https://content.jwplatform.com/feeds/m6LgPTlO.json',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'm6LgPTlO' },
  ],
  [
    'https://content.jwplatform.com/jw6/m6LgPTlO.xml',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'm6LgPTlO' },
  ],
  ['https://jwpsrv.com/feed/7kakZqpT.rss', 'media', { mediaId: '7kakZqpT' }],
  [
    'https://www.thrashermagazine.com/Embed.php?jwId=E7ottPyU&Remote=1&Width=610',
    'media',
    { scheme: 'https', mediaId: 'E7ottPyU' },
  ],
  [
    'https://www.thrashermagazine.com/Embed.php?ooyalaId=FrQIYjjR&Remote=1&Width=610',
    'media',
    { scheme: 'https', mediaId: 'FrQIYjjR' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://cdn.jwplayer.com/PLAYERS/pMReMeXT-U4CTA3JQ.HTML',
    'media',
    { mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://cdn.jwplayer.com/players',
  'https://cdn.jwplayer.com/v2/media/pMReMeXT/poster.jpg',
  'https://cdn.jwplayer.com/thumbs/H4mbSOk5-720.jpg',
  'https://content.jwplatform.com/libraries/TzPJRoGH.js',
  'https://cdn.jwplayer.com/videos/H4mbSOk5-480.mp4',
  'https://www.jwplayer.com/products',
  'https://evil.test/players/H4GXr873-abc12345.html',
  'https://www.rollingstone.com/players/23sPcUh4-necgKPaX.html',
  'https://www.thrashermagazine.com/Embed.php?ooyalaId=VwNTgxNTE6ZJf5TAzV66Br86xZ6DPyPZ&Remote=1&Width=610',
  'https://www.thrashermagazine.com/Embed.php?VideoId=2311&Remote=1&Width=610',
  'https://www.thrashermagazine.com/Embed.php?jwId=E7ottPy&Remote=1&Width=610', // Constructed.
  'https://www.thrashermagazine.com/Embed.php?jwId=E7ottPyUx&Remote=1&Width=610', // Constructed.
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://jw.www.salon.com/players/lICIK5Fp-r6Pl0rxU.js',
    'https://cdn.jwplayer.com/players/lICIK5Fp-r6Pl0rxU.html',
  ],
  [
    'http://medien.starseed.tv/players/4CkamCsv-wkIFJi9C.js',
    'https://cdn.jwplayer.com/players/4CkamCsv-wkIFJi9C.html',
  ],
  [
    'http://player.tekvizyonpc.com/players/pheaCWEO-8UsRiRDp.html',
    'https://cdn.jwplayer.com/players/pheaCWEO-8UsRiRDp.html',
  ],
  [
    'http://video-cdn.deadline.com/players/uy4DPJCv-SkrL5Pe1.html',
    'https://cdn.jwplayer.com/players/uy4DPJCv-SkrL5Pe1.html',
  ],
  [
    'http://video-cdn.hollywoodlife.com/players/p5NfjqPu-RiPpdJ98.html',
    'https://cdn.jwplayer.com/players/p5NfjqPu-RiPpdJ98.html',
  ],
  [
    'http://video-cdn.indiewire.com/players/oplRpGoR-PbCxl3wn.html',
    'https://cdn.jwplayer.com/players/oplRpGoR-PbCxl3wn.html',
  ],
  [
    'http://video-cdn.tvline.com/players/IcSFlGIT-BXMKjcHy.html',
    'https://cdn.jwplayer.com/players/IcSFlGIT-BXMKjcHy.html',
  ],
  [
    'http://video-cdn.variety.com/players/tX53eqqH-plsZnDJi.html',
    'https://cdn.jwplayer.com/players/tX53eqqH-plsZnDJi.html',
  ],
  [
    'http://video.firstam.tv/players/TTmjHtpi-Dtan3xss.html',
    'https://cdn.jwplayer.com/players/TTmjHtpi-Dtan3xss.html',
  ],
  [
    'http://video.rollingstone.com/players/23sPcUh4-necgKPaX.html',
    'https://cdn.jwplayer.com/players/23sPcUh4-necgKPaX.html',
  ],
  [
    'http://video.thegrio.com/players/0vmV3Au0-FrYmRxjw.js',
    'https://cdn.jwplayer.com/players/0vmV3Au0-FrYmRxjw.html',
  ],
  [
    'http://content.jwplatform.com/players/pMReMeXT-U4CTA3JQ.html',
    'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html',
  ],
  [
    'https://cdn.jwplayer.com/players/3yxeA1jN-owKqLLyJ.js',
    'https://cdn.jwplayer.com/players/3yxeA1jN-owKqLLyJ.html',
  ],
  [
    'http://content.bitsontherun.com/players/kh6HD3GG-ikv9kGND.js',
    'https://cdn.jwplayer.com/players/kh6HD3GG-ikv9kGND.html',
  ],
  [
    'http://content.bitsontherun.com/players/6paob9u5-Wbo3CRaF.js',
    'https://cdn.jwplayer.com/players/6paob9u5-Wbo3CRaF.html',
  ],
  [
    'http://content.bitsontherun.com/players/H3Nggg6c-svqBtzyp.swf',
    'https://cdn.jwplayer.com/players/H3Nggg6c-svqBtzyp.html',
  ],
  [
    'https://cdn.jwplayer.com/previews/XtkmEUkk-mFslriqe',
    'https://cdn.jwplayer.com/players/XtkmEUkk-mFslriqe.html',
  ],
  [
    'https://cdn.jwplayer.com/players/H4GXr873-.html',
    'https://cdn.jwplayer.com/players/H4GXr873.html',
  ],
  [
    'https://cdn.jwplayer.com/v2/media/hwhuyhFf?poster_width=640',
    'https://cdn.jwplayer.com/players/hwhuyhFf.html',
  ],
  [
    'https://cdn.jwplayer.com/v2/media/NEnylXdA#t',
    'https://cdn.jwplayer.com/players/NEnylXdA.html',
  ],
  ['http://jwpsrv.com/feed/7kakZqpT.rss', 'https://cdn.jwplayer.com/players/7kakZqpT.html'],
  [
    'https://www.thrashermagazine.com/Embed.php?jwId=E7ottPyU&Remote=1&Width=610',
    'https://cdn.jwplayer.com/players/E7ottPyU-kojh3gD4.html',
  ],
  [
    'https://www.thrashermagazine.com/Embed.php?ooyalaId=FrQIYjjR&Remote=1&Width=610',
    'https://cdn.jwplayer.com/players/FrQIYjjR-kojh3gD4.html',
  ],
]

describe('jwplayer', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(jwplayer, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(jwplayer.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(jwplayer, [value, expected], false)
  })

  it('should build the embed of a media in its saved player', () => {
    const value = {
      mediaId: 'pMReMeXT',
      playerId: 'U4CTA3JQ',
    }
    const expected = 'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html'

    expect(jwplayer.buildUrl('media', value)).toBe(expected)
  })

  it('should build the embed of a media in the default player', () => {
    const value = { mediaId: 'pMReMeXT' }
    const expected = 'https://cdn.jwplayer.com/players/pMReMeXT.html'

    expect(jwplayer.buildUrl('media', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(jwplayer, [value, key, params], true)
    })
  })
})
