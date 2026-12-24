import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { kaltura } from './kaltura.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_1pavfxkg',
    'entry',
    {
      partner: '1660902',
      subpartner: '166090200',
      uiconf: '25717641',
      partnerId: '1660902',
      entryId: '1_1pavfxkg',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/2503451/embedPlaykitJs/uiconf_id/49754663?iframeembed=true&entry_id=1_csldgzsc',
    'entry',
    { partner: '2503451', uiconf: '49754663', entryId: '1_csldgzsc' },
  ],
  [
    'https://cdnapisec.kaltura.com/p/2346171/sp/234617100/embedIframeJs/uiconf_id/42601131/partner_id/2346171?iframeembed=true&entry_id=0_bg4o7fhu&wid=1_z2u0xe5j',
    'entry',
    {
      partner: '2346171',
      subpartner: '234617100',
      uiconf: '42601131',
      partnerId: '2346171',
      entryId: '0_bg4o7fhu',
      wid: '1_z2u0xe5j',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_txx4an1j&flashvars%5Bks%5D=djJ8MTY2MDkwMnx',
    'entry',
    {
      partner: '1660902',
      subpartner: '166090200',
      uiconf: '25717641',
      partnerId: '1660902',
      entryId: '1_txx4an1j',
      ks: 'djJ8MTY2MDkwMnx',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/2189801/embedPlaykitJs/uiconf_id/52405342?iframeembed=true&entry_id=1_esq8y0qk&config%5Bprovider%5D=%7B%22widgetId%22%3A%221_k9ri0183%22%7D',
    'entry',
    {
      partner: '2189801',
      uiconf: '52405342',
      entryId: '1_esq8y0qk',
      provider: '{"widgetId":"1_k9ri0183"}',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/2503451/embedPlaykitJs/uiconf_id/49754663?iframeembed=true&entry_id=1_wyxnidl5&kalturaSeekFrom=95&kalturaClipTo=120',
    'entry',
    {
      partner: '2503451',
      uiconf: '49754663',
      entryId: '1_wyxnidl5',
      kalturaSeekFrom: '95',
      kalturaClipTo: '120',
    },
  ],
  [
    'https://api.ca.kaltura.com/p/148/sp/14800/embedIframeJs/uiconf_id/23449753/partner_id/148?iframeembed=true&entry_id=0_b5f0p6m7',
    'entry',
    {
      partner: '148',
      subpartner: '14800',
      uiconf: '23449753',
      partnerId: '148',
      entryId: '0_b5f0p6m7',
    },
  ],
  [
    'https://api.ca.kaltura.com/p/520801/embedPlaykitJs/uiconf_id/31230141?iframeembed=true&entry_id=1_w0bwzism&flashvars%5Bks%5D=djJ8NTIwODAx',
    'entry',
    {
      partner: '520801',
      uiconf: '31230141',
      entryId: '1_w0bwzism',
      ks: 'djJ8NTIwODAx',
    },
  ],
  [
    'https://cdnapi.kaltura.com/p/815152/sp/815152/embedIframeJs/uiconf_id/11411941/partner_id/815152?entry_id=1_1j6km6bn&autoembed=true',
    'entry',
    {
      scheme: 'https',
      host: 'cdnapi.kaltura.com',
      partner: '815152',
      subpartner: '815152',
      uiconf: '11411941',
      partnerId: '815152',
      entryId: '1_1j6km6bn',
    },
  ],
  [
    'https://cdnsecakmi.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?entry_id=1_1pavfxkg',
    'entry',
    {
      scheme: 'https',
      host: 'cdnsecakmi.kaltura.com',
      partner: '1660902',
      subpartner: '166090200',
      uiconf: '25717641',
      partnerId: '1660902',
      entryId: '1_1pavfxkg',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_txx4an1j&flashvars[mediaProxy.mediaPlayFrom]=0&wid=1_cpekzs9a',
    'entry',
    {
      partner: '1660902',
      subpartner: '166090200',
      uiconf: '25717641',
      partnerId: '1660902',
      entryId: '1_txx4an1j',
      playFrom: '0',
      wid: '1_cpekzs9a',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/2375811/sp/237581100/embedIframeJs/uiconf_id/41951101/partner_id/2375811?iframeembed=true&entry_id=1_vni6k5wu&flashvars[mediaProxy.mediaPlayTo]=120',
    'entry',
    {
      partner: '2375811',
      subpartner: '237581100',
      uiconf: '41951101',
      partnerId: '2375811',
      entryId: '1_vni6k5wu',
      playTo: '120',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.kaltura.com//p/662741/embedPlaykitJs/uiconf_id/52649342?iframeembed=true&entry_id=1_nszp16c7',
    'entry',
    {
      scheme: 'https',
      host: 'kaltura.com',
      partner: '662741',
      uiconf: '52649342',
      entryId: '1_nszp16c7',
    },
  ],
  [
    'https://cdnapisec.kaltura.com/p/662741/embedPlaykitJs/uiconf_id/52649342?iframeembed=true&amp;entry_id=1_nszp16c7',
    'entry',
    { partner: '662741', uiconf: '52649342', entryId: '1_nszp16c7' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://cdnapisec.kaltura.com/p/520801/sp/52080100/embedIframeJs/uiconf_id/31230141/partner_id/520801?iframeembed=true',
  'https://cdnapisec.kaltura.com/x/p/520801/embedPlaykitJs/uiconf_id/52714152?iframeembed=true&entry_id=1_w0bwzism',
  'https://cdnapisec.kaltura.com/p/1660902/thumbnail/entry_id/1_1pavfxkg/width/640',
  'https://2401761.mediaspace.kaltura.com/embed/secure/iframe/entryId/0_kfreggwh/uiConfId/42593641',
  'https://evil.test/p/1758271/embedPlaykitJs/uiconf_id/1?iframeembed=true&entry_id=1_jhjo10ru',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://cdnapisec.kaltura.com/index.php/kwidget/wid/_557781/uiconf_id/22845202/entry_id/1_plr1syf3',
    'https://cdnapisec.kaltura.com/p/557781/sp/55778100/embedIframeJs/uiconf_id/22845202/partner_id/557781?iframeembed=true&entry_id=1_plr1syf3',
  ],
  [
    'http://cdnapi.kaltura.com/p/483511/sp/48351100/embedIframeJs/uiconf_id/5590821/partner_id/483511?iframeembed=true&entry_id=0_hjiuf078',
    'https://cdnapisec.kaltura.com/p/483511/sp/48351100/embedIframeJs/uiconf_id/5590821/partner_id/483511?iframeembed=true&entry_id=0_hjiuf078',
  ],
  [
    'https://cdnapisec.kaltura.com/p/1758271/sp/175827100/embedIframeJs/uiconf_id/29300931/partner_id/1758271?autoembed=true&entry_id=1_jhjo10ru&playerId=kaltura_player_1484668390&width=560',
    'https://cdnapisec.kaltura.com/p/1758271/sp/175827100/embedIframeJs/uiconf_id/29300931/partner_id/1758271?iframeembed=true&entry_id=1_jhjo10ru',
  ],
  [
    'https://cdnapisec.kaltura.com/p/2010292/sp/201029200/embedIframeJs/uiconf_id/32599141/partner_id/2010292?iframeembed=true&playerId=kaltura_player&entry_id=1_toaz3mam&widget_id=1_klzfz8r6',
    'https://cdnapisec.kaltura.com/p/2010292/sp/201029200/embedIframeJs/uiconf_id/32599141/partner_id/2010292?iframeembed=true&entry_id=1_toaz3mam&widget_id=1_klzfz8r6',
  ],
  [
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_txx4an1j&flashvars[ks]=djJ8MTY2MDkwMnx&flashvars[streamerType]=auto',
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_txx4an1j&flashvars[ks]=djJ8MTY2MDkwMnx',
  ],
  [
    'https://api.ca.kaltura.com/p/148/sp/14800/embedIframeJs/uiconf_id/23449753/partner_id/148?iframeembed=true&playerId=kaltura_player&entry_id=0_b5f0p6m7&wid=0_xhr2d1gf',
    'https://api.ca.kaltura.com/p/148/sp/14800/embedIframeJs/uiconf_id/23449753/partner_id/148?iframeembed=true&entry_id=0_b5f0p6m7&wid=0_xhr2d1gf',
  ],
  [
    'https://cdnsecakmi.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_1pavfxkg',
    'https://cdnapisec.kaltura.com/p/1660902/sp/166090200/embedIframeJs/uiconf_id/25717641/partner_id/1660902?iframeembed=true&entry_id=1_1pavfxkg',
  ],
  [
    'https://cdnapisec.kaltura.com/p/2375811/sp/237581100/embedIframeJs/uiconf_id/41951101/partner_id/2375811?iframeembed=true&playerId=kplayer&entry_id=1_vni6k5wu&flashvars[streamerType]=auto&flashvars[mediaProxy.mediaPlayTo]=120&flashvars[mediaProxy.mediaPlayFrom]=30',
    'https://cdnapisec.kaltura.com/p/2375811/sp/237581100/embedIframeJs/uiconf_id/41951101/partner_id/2375811?iframeembed=true&entry_id=1_vni6k5wu&flashvars[mediaProxy.mediaPlayFrom]=30&flashvars[mediaProxy.mediaPlayTo]=120',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.kaltura.com/index.php/kwidget/cache_st/1296118817/wid/_423851/uiconf_id/3351381/entry_id/1_uida6ix6',
    'https://cdnapisec.kaltura.com/p/423851/sp/42385100/embedIframeJs/uiconf_id/3351381/partner_id/423851?iframeembed=true&entry_id=1_uida6ix6',
  ],
  [
    'https://www.kaltura.com//p/662741/embedPlaykitJs/uiconf_id/52649342?iframeembed=true&amp;entry_id=1_nszp16c7',
    'https://cdnapisec.kaltura.com/p/662741/embedPlaykitJs/uiconf_id/52649342?iframeembed=true&entry_id=1_nszp16c7',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://api.ca.kaltura.com/p/123/sp/12300/embedIframeJs/uiconf_id/456/partner_id/123?iframeembed=true&entry_id=1_abc',
    'https://api.ca.kaltura.com/p/123/sp/12300/embedIframeJs/uiconf_id/456/partner_id/123?iframeembed=true&entry_id=1_abc',
  ],
  [
    'https://api.ca.kaltura.com/p/123/embedPlaykitJs/uiconf_id/456?iframeembed=true&entry_id=1_abc',
    'https://api.ca.kaltura.com/p/123/embedPlaykitJs/uiconf_id/456?iframeembed=true&entry_id=1_abc',
  ],
]

describe('kaltura', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(kaltura, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(kaltura.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(kaltura, [value, expected], false)
  })

  it.todo('should keep the clip start and end the embedIframeJs player reads', () => {
    // `flashvars[mediaProxy.mediaPlayFrom]` and `flashvars[mediaProxy.mediaPlayTo]` set where the
    // clip starts and ends, and `flashvars[localizationCode]` the player's language. A bracketed
    // name cannot go in a query list, so the main URL drops them.
  })

  it.todo('should read the extwidget route as the embedIframeJs player', () => {
    // `/index.php/extwidget/embedIframe/entry_id/{entryId}/widget_id/_{partner}/uiconf_id/{uiconf}`
    // names the player `/p/{partner}/sp/{partner}00/embedIframeJs/…`, as the kwidget row does.
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = kaltura.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && kaltura.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(kaltura, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kaltura, [value, expected], true)
    })
  })
})
