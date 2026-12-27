import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { mixcloud } from './mixcloud.js'

const embedCases: Array<EmbedCase> = [
  [
    'http://www.mixcloud.com/media/swf/player/mixcloudLoader.swf?feed=http%3A%2F%2Fwww.mixcloud.com%2Ffrederik%2Foct-2011-exclusive-set%2F&embed_type=widget_standard',
    'show',
    { user: 'frederik', slug: 'oct-2011-exclusive-set' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=/photogmusic/no-filter/',
    'show',
    { user: 'photogmusic', slug: 'no-filter' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=%2Fdjselarom%2Fdark-synthesis-25%2F&hide_cover=1',
    'show',
    { user: 'djselarom', slug: 'dark-synthesis-25' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=https%3A%2F%2Fwww.mixcloud.com%2Fdjgavinboyd%2Fsoul-has-no-tempo-radio-11-011216%2F&hide_cover=1',
    'show',
    { user: 'djgavinboyd', slug: 'soul-has-no-tempo-radio-11-011216' },
  ],
  [
    'https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&mini=1&hide_artwork=1&feed=%2Fdjgavinboyd%2Fsoul-has-no-tempo%2F',
    'show',
    { user: 'djgavinboyd', slug: 'soul-has-no-tempo' },
  ],
  [
    'https://www.mixcloud.com/media/swf/player/mixcloudLoader.swf?feed=http%3A%2F%2Fwww.mixcloud.com%2FFakeIDRadio%2F4-natty-champs%2F&embed_type=widget_standard',
    'show',
    { user: 'FakeIDRadio', slug: '4-natty-champs' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=%2Ffunairacing%2F9-%E3%81%82%E3%81%B9c%E9%96%A2%E6%9D%B1%2F',
    'show',
    { user: 'funairacing', slug: '9-あべc関東' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=/szita-jános/show/',
    'show',
    { user: 'szita-jános', slug: 'show' },
  ],
  [
    'https://www.mixcloud.com/photogmusic/no-filter/',
    'show',
    { user: 'photogmusic', slug: 'no-filter' },
  ],
  ['https://www.mixcloud.com/discover/jazz/', 'show', { user: 'discover', slug: 'jazz' }],
  ['https://www.mixcloud.com/widget/iframe/', 'show', { user: 'widget', slug: 'iframe' }],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=%2Fcategories%2Fhouse%2Ftop%2F',
    'show',
    { user: 'widget', slug: 'iframe' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=%2Fphotogmusic%2F',
    'show',
    { user: 'widget', slug: 'iframe' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2FMoonyTj%2Fplaylists%2Finterseccionesradio%2F',
    'playlist',
    { user: 'MoonyTj', playlist: 'interseccionesradio' },
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=https%3A%2F%2Fwww.mixcloud.com%2Fjc_soulROCKS%2Fplaylists%2Fprogressive-soul%2F&hide_cover=1',
    'playlist',
    { user: 'jc_soulROCKS', playlist: 'progressive-soul' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://mixcloud.com/widget/iframe/?feed=%2Faysuuygur%2Fseksin-evrimi%2F',
    'show',
    { user: 'aysuuygur', slug: 'seksin-evrimi' },
  ],
  [
    'https://player-widget.mixcloud.com/widget/iframe?feed=%2Faysuuygur%2Fseksin-evrimi%2F',
    'show',
    { user: 'aysuuygur', slug: 'seksin-evrimi' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player-widget.mixcloud.com/widget/iframe/?feed=%2Fphotogmusic%2F',
  'http://www.mixcloud.com/media/swf/player/mixcloudLoader.swf',
  'https://audio.mixcloud.com/x/y.m4a',
  'https://thumbnailer.mixcloud.com/unsafe/cover.jpg',
  'https://evil.test/widget/iframe/?feed=%2Fphotogmusic%2Fno-filter%2F',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.mixcloud.com/djgavinboyd/soul-has-no-tempo-radio-11-011216/?utm_source=x',
    'https://www.mixcloud.com/widget/iframe/?feed=/djgavinboyd/soul-has-no-tempo-radio-11-011216/',
  ],
  [
    'http://www.mixcloud.com/media/swf/player/mixcloudLoader.swf?feed=http%3A%2F%2Fwww.mixcloud.com%2Ffrederik%2Foct-2011-exclusive-set%2F&embed_type=widget_standard',
    'https://www.mixcloud.com/widget/iframe/?feed=/frederik/oct-2011-exclusive-set/',
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=%2Fphotogmusic%2Fno-filter-may-28-2018-hour-one%2F',
    'https://www.mixcloud.com/widget/iframe/?feed=/photogmusic/no-filter-may-28-2018-hour-one/',
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=https%3A%2F%2Fwww.mixcloud.com%2Fdjgavinboyd%2Fsoul-has-no-tempo-radio-11-011216%2F&hide_cover=1',
    'https://www.mixcloud.com/widget/iframe/?feed=/djgavinboyd/soul-has-no-tempo-radio-11-011216/',
  ],
  [
    'https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&light=1&feed=%2Fdjgavinboyd%2Fsoul-has-no-tempo%2F',
    'https://www.mixcloud.com/widget/iframe/?feed=/djgavinboyd/soul-has-no-tempo/',
  ],
  [
    'https://www.mixcloud.com/media/swf/player/mixcloudLoader.swf?feed=http%3A%2F%2Fwww.mixcloud.com%2FFakeIDRadio%2F4-natty-champs%2F&embed_type=widget_standard',
    'https://www.mixcloud.com/widget/iframe/?feed=/FakeIDRadio/4-natty-champs/',
  ],
  [
    'https://player-widget.mixcloud.com/widget/iframe/?feed=https%3A%2F%2Fwww.mixcloud.com%2Femergingspecies%2Femsp-radio-wordplay-special%2F&hide_cover=1',
    'https://www.mixcloud.com/widget/iframe/?feed=/emergingspecies/emsp-radio-wordplay-special/',
  ],
  [
    'https://player-widget.mixcloud.com/?feed=https%3A%2F%2Fwww.mixcloud.com%2Fmusicismysanctuary%2Fbalance-581-hosted-by-spacewalker%2F&hide_cover=1',
    'https://www.mixcloud.com/widget/iframe/?feed=/musicismysanctuary/balance-581-hosted-by-spacewalker/',
  ],
  [
    'https://player-widget.mixcloud.com/?feed=%2Femergingspecies%2Femsp-radio-wordplay-special%2F',
    'https://www.mixcloud.com/widget/iframe/?feed=/emergingspecies/emsp-radio-wordplay-special/',
  ],
  [
    'https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2FMoonyTj%2Fplaylists%2Finterseccionesradio%2F',
    'https://www.mixcloud.com/widget/iframe/?feed=/MoonyTj/playlists/interseccionesradio/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player-widget.mixcloud.com/widget/iframe?feed=%2Faysuuygur%2Fseksin-evrimi%2F',
    'https://www.mixcloud.com/widget/iframe/?feed=/aysuuygur/seksin-evrimi/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.mixcloud.com/widget/iframe/?feed=/photogmusic/no-filter/',
    'https://www.mixcloud.com/photogmusic/no-filter/',
  ],
  [
    'https://www.mixcloud.com/widget/iframe/?feed=/MoonyTj/playlists/interseccionesradio/',
    'https://www.mixcloud.com/MoonyTj/playlists/interseccionesradio/',
  ],
]

describe('mixcloud', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(mixcloud, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(mixcloud.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mixcloud, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(mixcloud.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(mixcloud, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mixcloud, [value, expected], true)
    })
  })
})
