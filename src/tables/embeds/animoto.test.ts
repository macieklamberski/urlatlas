import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { animoto } from './animoto.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://player.animoto.com/play.html?f=x3cf1cSZahC2T87RUGnwMg',
    'video',
    { id: 'x3cf1cSZahC2T87RUGnwMg' },
  ],
  [
    'http://embed.animoto.com/play.html?w=swf/production/vp1&e=1404998643&f=7zBIJENBJfV0eCcnuEjACw&d=0&m=a&r=360p&volume=75&start_res=360p&i=m&options=',
    'video',
    { id: '7zBIJENBJfV0eCcnuEjACw' },
  ],
  [
    'https://s3.amazonaws.com/embed.animoto.com/play.html?w=swf/production/vp1&e=1628444846&f=ShsxeBjr7Fgizs7IhGiVnQ&d=0&m=p&r=360p+480p&volume=100&start_res=720p&i=m',
    'video',
    { id: 'ShsxeBjr7Fgizs7IhGiVnQ' },
  ],
  [
    'http://static.animoto.com/swf/w.swf?w=swf/vp1&e=1316041867&f=Xt7wc8P6wj1Dm1juWDJB1w&d=150&m=p&r=240p&volume=100&start_res=240p&i=m&options=',
    'video',
    { id: 'Xt7wc8P6wj1Dm1juWDJB1w' },
  ],
  [
    'https://d150hyw1dtprld.cloudfront.net/swf/w.swf?w=swf/production/vp1&e=1798172431&f=8yZgzIn1mb0cxDsL0QrkUg&d=0&m=p&r=360x360+480x480&i=m&options=',
    'video',
    { id: '8yZgzIn1mb0cxDsL0QrkUg' },
  ],
  ['https://animoto.com/play/lOQ0AZE7TOF03FD2hc4SMA', 'video', { id: 'lOQ0AZE7TOF03FD2hc4SMA' }],
  [
    'https://animoto.com/play/lOQ0AZE7TOF03FD2hc4SMA/extra',
    'video',
    { id: 'lOQ0AZE7TOF03FD2hc4SMA' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://player.animoto.com/play.html?w=swf/production/vp1&amp;f=x3cf1cSZahC2T87RUGnwMg',
    'video',
    { id: 'x3cf1cSZahC2T87RUGnwMg' },
  ],
  [
    'https://player.animoto.com/PLAY.html?f=x3cf1cSZahC2T87RUGnwMg',
    'video',
    { id: 'x3cf1cSZahC2T87RUGnwMg' },
  ],
  ['https://animoto.com/play/x3cf1cSZahC2T87RUGnwMg/', 'video', { id: 'x3cf1cSZahC2T87RUGnwMg' }],
  [
    'https://www.animoto.com/play/x3cf1cSZahC2T87RUGnwMg',
    'video',
    { id: 'x3cf1cSZahC2T87RUGnwMg' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.animoto.com/play.html',
  'https://player.animoto.com/play.html?f=',
  'https://player.animoto.com/x/play.html?f=x3cf1cSZahC2T87RUGnwMg',
  'https://player.animoto.com/play.html/extra?f=x3cf1cSZahC2T87RUGnwMg',
  'https://s3.amazonaws.com/evil.test/play.html?f=x3cf1cSZahC2T87RUGnwMg',
  'https://animoto.com/education/classroom',
  'http://wanimoto.clearspring.com/o/46928cc51133af17/4b2b80ea76b4244e/46928cc51133af17/8b25e4d3/widget.js',
  'https://evil.test/play.html?f=x3cf1cSZahC2T87RUGnwMg',
  'https://player.animoto.com.evil.test/play.html?f=x3cf1cSZahC2T87RUGnwMg',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.animoto.com/play.html?w=swf/production/vp1&e=1798152373&f=OZM975uIb2WvJJyuWKs1jg&d=0&m=p&r=360p+720p&i=m&ct=Click%20Here&cu=http://example.com&asset_domain=s3-p.animoto.com&animoto_domain=animoto.com&options=',
    'https://player.animoto.com/play.html?f=OZM975uIb2WvJJyuWKs1jg',
  ],
  [
    'http://embed.animoto.com/play.html?w=swf/production/vp1&e=1404998643&f=7zBIJENBJfV0eCcnuEjACw&options=autostart',
    'https://player.animoto.com/play.html?f=7zBIJENBJfV0eCcnuEjACw',
  ],
  [
    'https://s3.amazonaws.com/embed.animoto.com/play.html?w=swf/production/vp1&e=1628444846&f=ShsxeBjr7Fgizs7IhGiVnQ&d=0&m=p&r=360p+480p&volume=100&start_res=720p&i=m',
    'https://player.animoto.com/play.html?f=ShsxeBjr7Fgizs7IhGiVnQ',
  ],
  [
    'http://static.animoto.com/swf/w.swf?w=swf/vp1&e=1316041867&f=Xt7wc8P6wj1Dm1juWDJB1w&d=150',
    'https://player.animoto.com/play.html?f=Xt7wc8P6wj1Dm1juWDJB1w',
  ],
  [
    'http://animoto.com/play/VFj26bcmZ1TPENh4kok67g?utm_source=&utm_medium=player',
    'https://player.animoto.com/play.html?f=VFj26bcmZ1TPENh4kok67g',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://s3.amazonaws.com/embed.animoto.com/play.html?w=swf/production/vp1&e=1628444846&f=ShsxeBjr7Fgizs7IhGiVnQ&d=0',
    'https://animoto.com/play/ShsxeBjr7Fgizs7IhGiVnQ',
  ],
]

describe('animoto', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(animoto, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(animoto.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(animoto, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(animoto.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(animoto, [value, key, params], true)
    })
  })
})
