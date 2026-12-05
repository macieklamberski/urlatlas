import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { kindle } from './kindle.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://read.amazon.com/kp/card?asin=B08DGQCKF3',
    'book',
    { scheme: 'https', host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.com/kp/card?preview=inline&linkCode=kpd&ref_=k4w_oembed_dQVcnKwFnAcXcz&asin=B08DGQCKF3&tag=kpembed-20',
    'book',
    { scheme: 'https', host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.co.uk/kp/card?asin=B08DGQCKF3&preview=inline',
    'book',
    { scheme: 'https', host: 'read.amazon.co.uk', asin: 'B08DGQCKF3' },
  ],
  [
    'https://read.amazon.com.au/kp/card?preview=inline&linkCode=ll1&ref_=k4w_oembed_y0sSritwWwbv0o&asin=B09SLB7V48&tag=yusukeblog00-22',
    'book',
    { scheme: 'https', host: 'read.amazon.com.au', asin: 'B09SLB7V48' },
  ],
  [
    'https://lesen.amazon.de/kp/card?preview=inline&linkCode=kpd&ref_=k4w_oembed_IWygh7LxwTfj6U&asin=B019C57GLO&tag=kpembed-20',
    'book',
    { scheme: 'https', host: 'lesen.amazon.de', asin: 'B019C57GLO' },
  ],
  [
    'https://ler.amazon.com.br/kp/card?asin=6587113036',
    'book',
    { scheme: 'https', host: 'ler.amazon.com.br', asin: '6587113036' },
  ],
  [
    'https://leer.amazon.com.mx/kp/card?asin=B079NXRP4H',
    'book',
    { scheme: 'https', host: 'leer.amazon.com.mx', asin: 'B079NXRP4H' },
  ],
  [
    'https://lire.amazon.fr/kp/card?asin=1549720864',
    'book',
    { scheme: 'https', host: 'lire.amazon.fr', asin: '1549720864' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://read.amazon.com/kp/card?asin=B09KT8838X&amp;preview=newtab&amp;linkCode=kpe&amp;ref_=cm_sw_r_kb_dp_WANT1RK5JJX35VAMQE8X&amp;hideBuy=true&amp;hideShare=true',
    'book',
    { scheme: 'https', host: 'read.amazon.com', asin: 'B09KT8838X' },
  ],
  [
    'https://read.amazon.com/kp/card/?asin=B08DGQCKF3',
    'book',
    { scheme: 'https', host: 'read.amazon.com', asin: 'B08DGQCKF3' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://read.amazon.com/kp/card?preview=inline',
  'https://read.amazon.com/kp/cards?asin=B08DGQCKF3',
  'https://read.amazon.com/x/kp/card?asin=B08DGQCKF3',
  'https://x.read.amazon.com/kp/card?asin=B08DGQCKF3',
  'https://read.amazon.com.evil.test/kp/card?asin=B08DGQCKF3',
  'https://amazon.com.evil.test/kp/card?asin=B08DGQCKF3',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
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
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(kindle, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(kindle.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(kindle, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(kindle, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(kindle, [value, expected], true)
    })
  })
})
