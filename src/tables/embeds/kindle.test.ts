import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { kindle } from './kindle.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://read.amazon.com/kp/card?asin=B08DGQCKF3',
    'book',
    { host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.com/kp/card?preview=inline&linkCode=kpd&ref_=k4w_oembed_dQVcnKwFnAcXcz&asin=B08DGQCKF3&tag=kpembed-20',
    'book',
    { host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.co.uk/kp/card?asin=B08DGQCKF3&preview=inline',
    'book',
    { host: 'read.amazon.co.uk', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.com.au/kp/card?preview=inline&linkCode=ll1&ref_=k4w_oembed_y0sSritwWwbv0o&asin=B09SLB7V48&tag=yusukeblog00-22',
    'book',
    { host: 'read.amazon.com.au', asin: 'B09SLB7V48' },
  ],
  [
    'https://lesen.amazon.de/kp/card?preview=inline&linkCode=kpd&ref_=k4w_oembed_IWygh7LxwTfj6U&asin=B019C57GLO&tag=kpembed-20',
    'book',
    { host: 'lesen.amazon.de', asin: 'B019C57GLO' },
  ],
  [
    'https://ler.amazon.com.br/kp/card?asin=6587113036',
    'book',
    { host: 'ler.amazon.com.br', asin: '6587113036' },
  ],
  [
    'https://leer.amazon.com.mx/kp/card?asin=B079NXRP4H',
    'book',
    { host: 'leer.amazon.com.mx', asin: 'B079NXRP4H' },
  ],
  [
    'https://lire.amazon.fr/kp/card?asin=1549720864',
    'book',
    { host: 'lire.amazon.fr', asin: '1549720864' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://read.amazon.com/kp/card?asin=B09KT8838X&amp;preview=newtab&amp;linkCode=kpe&amp;ref_=cm_sw_r_kb_dp_WANT1RK5JJX35VAMQE8X&amp;hideBuy=true&amp;hideShare=true',
    'book',
    { host: 'read.amazon.com', asin: 'B09KT8838X' },
  ],
  [
    'https://read.amazon.com/kp/card/?asin=B08DGQCKF3',
    'book',
    { host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://read.amazon.com/kp/card?preview=inline',
  'https://read.amazon.com/kp/cards?asin=B08DGQCKF3',
  'https://read.amazon.com/x/kp/card?asin=B08DGQCKF3',
  'https://x.read.amazon.com/kp/card?asin=B08DGQCKF3',
  'https://read.amazon.com.evil.test/kp/card?asin=B08DGQCKF3',
  'https://amazon.com.evil.test/kp/card?asin=B08DGQCKF3',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://leggi.amazon.it/kp/card?preview=inline&linkCode=kpd&ref_=k4w_oembed_T6RnpneE6MeNc7&asin=B0FP373343&tag=kpembed-20',
    'https://leggi.amazon.it/kp/card?asin=B0FP373343',
  ],
  [
    'https://leer.amazon.es/kp/card?preview=inline&linkCode=ll1&ref_=k4w_oembed_CkjSxBKKfyfasn&asin=B09GKYBZTJ&tag=juandedev-21',
    'https://leer.amazon.es/kp/card?asin=B09GKYBZTJ',
  ],
  [
    'https://read.amazon.in/kp/card?asin=B08DGQCKF3&preview=inline',
    'https://read.amazon.in/kp/card?asin=B08DGQCKF3',
  ],
  [
    'http://read.amazon.com/kp/card?asin=B08DGQCKF3',
    'https://read.amazon.com/kp/card?asin=B08DGQCKF3',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://lesen.amazon.de/kp/card?preview=inline&#038;linkCode=kpd&#038;ref_=k4w_oembed_IWygh7LxwTfj6U&#038;asin=B019C57GLO&#038;tag=kpembed-20',
    'https://lesen.amazon.de/kp/card?asin=B019C57GLO',
  ],
  [
    'https://read.amazon.com/kp/card/?asin=B08DGQCKF3',
    'https://read.amazon.com/kp/card?asin=B08DGQCKF3',
  ],
]

describe('kindle', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(kindle, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(kindle.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(kindle, [value, expected], false)
  })

  it('should write a card read on any host as the card on that host', () => {
    const value = 'https://read.example.com/kp/card?asin=B08DGQCKF3&preview=inline'
    const expected = 'https://read.example.com/kp/card?asin=B08DGQCKF3'

    expect(kindle.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(kindle, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kindle, [value, expected], true)
    })
  })
})
