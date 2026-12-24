import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { cnn } from './cnn.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://fave.api.cnn.io/v1/fav/?video=politics/2020/11/07/biden-wins-election-vpx.cnn&customer=cnn&edition=domestic&env=prod',
    'video',
    { id: 'politics/2020/11/07/biden-wins-election-vpx.cnn' },
  ],
  [
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn&customer=cnn&edition=international&env=prod',
    'video',
    {
      scheme: 'https',
      host: 'fave.api.cnn.io',
      id: 'arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn',
      edition: 'international',
    },
  ],
  [
    'https://fave.api.cnn.io/v1/fav/?video=cnn-en-espanol/2018/02/16/caminata-espacial-en-la-eei.cnn',
    'video',
    {
      scheme: 'https',
      host: 'fave.api.cnn.io',
      id: 'cnn-en-espanol/2018/02/16/caminata-espacial-en-la-eei.cnn',
    },
  ],
  [
    'http://www.cnn.com/video/api/embed.html#/video/living/2014/01/11/ac-intv-fallon-neuroscientist-finds-psychopathy.cnn',
    'video',
    {
      scheme: 'http',
      host: 'www.cnn.com',
      id: 'living/2014/01/11/ac-intv-fallon-neuroscientist-finds-psychopathy.cnn',
    },
  ],
  [
    'http://edition.cnn.com/video/savp/evp/?loc=int&vid=/video/business/2008/04/22/tucker.nau.nola.cnn',
    'video',
    { scheme: 'http', host: 'edition.cnn.com', id: 'business/2008/04/22/tucker.nau.nola.cnn' },
  ],
  [
    'http://i.cdn.turner.com/cnn/.element/apps/cvp/3.0/swf/cnn_416x234_embed.swf?context=embed&videoId=politics/2011/02/27/rs.book.google.power.cnn',
    'video',
    {
      scheme: 'http',
      host: 'i.cdn.turner.com',
      player: '3.0/swf/cnn_416x234_embed',
      id: 'politics/2011/02/27/rs.book.google.power.cnn',
    },
  ],
  [
    'http://i.cdn.turner.com/cnn/.element/js/2.0/video/evp/module.js?loc=dom&vid=/video/politics/2009/05/21/obama.guantanamo.cnn',
    'video',
    {
      scheme: 'http',
      host: 'i.cdn.turner.com',
      version: '2.0',
      id: 'politics/2009/05/21/obama.guantanamo.cnn',
    },
  ],
  [
    'https://www.cnn.com/videos/politics/2020/11/07/biden-wins-election-vpx.cnn',
    'video',
    { scheme: 'https', host: 'www.cnn.com', id: 'politics/2020/11/07/biden-wins-election-vpx.cnn' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://fave.api.cnn.io/v1/fav?video=politics/2020/11/07/biden-wins-election-vpx.cnn',
    'video',
    {
      scheme: 'https',
      host: 'fave.api.cnn.io',
      id: 'politics/2020/11/07/biden-wins-election-vpx.cnn',
    },
  ],
  [
    'https://fave.api.cnn.io/V1/FAV/?video=politics/2020/11/07/biden-wins-election-vpx.cnn',
    'video',
    {
      scheme: 'https',
      host: 'fave.api.cnn.io',
      id: 'politics/2020/11/07/biden-wins-election-vpx.cnn',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://fave.api.cnn.io/v1/fav/?customer=cnn&edition=domestic&env=prod',
  'https://fave.api.cnn.io/v1/fav/?video=19701&customer=cnn',
  'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn%26env%3Ddev',
  'http://i.cdn.turner.com/v5cache/TBS/cvp/teamcoco_drupal_embed.swf?context=teamcoco_embed_offsite&videoId=19701',
  'http://i.cdn.turner.com/cnn/.element/apps/cvp/3.0/swf/cnn_416x234_embed.swf',
  'http://i.cdn.turner.com/x/cnn/.element/apps/cvp/3.0/swf/cnn_416x234_embed.swf?videoId=politics/2011/02/27/rs.book.google.power.cnn',
  'http://i.cdn.turner.com/cnn/.element/js/2.0/video/evp/module.js?loc=dom',
  'https://evil.test/v1/fav/?video=us/2018/06/24/finding-hope-suicide-special-report-full-show.cnn',
  'https://fave.api.cnn.io.evil.test/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn&customer=cnn&edition=international&env=prod',
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn&customer=cnn&edition=domestic&env=prod',
  ],
  [
    'http://www.cnn.com/video/api/embed.html#/video/world/2009/07/30/ctw.perry.beruit.party.tour.cnn',
    'https://fave.api.cnn.io/v1/fav/?video=world/2009/07/30/ctw.perry.beruit.party.tour.cnn&customer=cnn&edition=domestic&env=prod',
  ],
  [
    'http://edition.cnn.com/video/savp/evp/?loc=int&vid=/video/business/2008/04/22/tucker.nau.nola.cnn',
    'https://fave.api.cnn.io/v1/fav/?video=business/2008/04/22/tucker.nau.nola.cnn&customer=cnn&edition=domestic&env=prod',
  ],
  [
    'http://i.cdn.turner.com/cnn/.element/apps/cvp/3.0/swf/cnn_416x234_embed.swf?context=embed_edition&videoId=bestoftv/2011/05/31/exp.nr.cell.phone.carcinogen.cnn',
    'https://fave.api.cnn.io/v1/fav/?video=bestoftv/2011/05/31/exp.nr.cell.phone.carcinogen.cnn&customer=cnn&edition=domestic&env=prod',
  ],
  [
    'https://www.cnn.com/videos/us/2018/06/24/finding-hope-suicide-special-report-full-show.cnn',
    'https://fave.api.cnn.io/v1/fav/?video=us/2018/06/24/finding-hope-suicide-special-report-full-show.cnn&customer=cnn&edition=domestic&env=prod',
  ],
  [
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.CNN&customer=cnn&edition=international&env=prod',
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.CNN&customer=cnn&edition=domestic&env=prod',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://fave.api.cnn.io/v1/fav?video=politics/2020/11/07/biden-wins-election-vpx.cnn',
    'https://fave.api.cnn.io/v1/fav/?video=politics/2020/11/07/biden-wins-election-vpx.cnn&customer=cnn&edition=domestic&env=prod',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://fave.api.cnn.io/v1/fav/?video=arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn&customer=cnn&edition=domestic&env=prod',
    'https://www.cnn.com/videos/arts/2018/07/09/spencer-tunick-nude-art-melbourne.cnn',
  ],
]

describe('cnn', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(cnn, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(cnn.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(cnn, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(cnn.getPageUrl(value)).toBe(expected)
  })

  it('should build no player for a video id holding a question mark', () => {
    const value = { id: 'arts/2018/07/09/spencer-tunick?x.cnn' }

    expect(cnn.buildUrl('video', value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(cnn, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(cnn, [value, expected], true)
    })
  })

  it.todo('should read a video page carrying a query as the video', () => {
    // `/videos/{+id}` takes the rest of the URL, so `/videos/us/2018/06/24/x.cnn?utm_source=a`
    // reads the query into the id, which the check then refuses.
  })
})
