import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { giphy } from './giphy.js'

const embedCases: Array<EmbedCase> = [
  ['https://giphy.com/embed/3o7TKSjRrfIPjeiVyM', 'gif', { id: '3o7TKSjRrfIPjeiVyM' }],
  [
    'https://giphy.com/gifs/funny-cat-3o7TKSjRrfIPjeiVyM',
    'gif',
    { scheme: 'https', slug: 'funny-cat', id: '3o7TKSjRrfIPjeiVyM' },
  ],
  [
    'https://giphy.com/gifs/3o6vXH7qktAzV4fJss',
    'gif',
    { scheme: 'https', id: '3o6vXH7qktAzV4fJss' },
  ],
  [
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'gif',
    { scheme: 'https', media: 'media4', cid: 'Y2lkPTc5MGI3NjExZ2Q', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://i.giphy.com/media/6zwCn1vbgaYZDVnQt2/giphy.webp',
    'gif',
    { scheme: 'https', media: 'i', id: '6zwCn1vbgaYZDVnQt2' },
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.webp',
    'gif',
    { scheme: 'https', media: 'media4', cid: 'Y2lkPTc5MGI3NjExZ2Q', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://i.giphy.com/6zwCn1vbgaYZDVnQt2.gif',
    'gif',
    { scheme: 'https', media: 'i', id: '6zwCn1vbgaYZDVnQt2' },
  ],
  [
    'https://i.giphy.com/6zwCn1vbgaYZDVnQt2.webp',
    'gif',
    { scheme: 'https', media: 'i', id: '6zwCn1vbgaYZDVnQt2' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://giphy.com/embed/3o7TKSjRrfIPjeiVyM/', 'gif', { id: '3o7TKSjRrfIPjeiVyM' }],
]

const refusedEmbedValues: Array<string> = [
  'https://giphy.com/about',
  'https://giphy.com/x/embed/abc123',
  'https://giphy.com/gifs/abc_def.x',
  'https://media.giphy.com/media/abc_def.x/giphy.gif',
  'https://i.giphy.com/abc_def.gif',
  'https://i.giphy.com/6zwCn1vbgaYZDVnQt2.mp4',
  'https://evil.test/embed/abc123?giphy.com/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://giphy.com/gifs/funny-cat-3o7TKSjRrfIPjeiVyM',
    'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM',
  ],
  [
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE/twitter/iframe',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  [
    'https://media.giphy.com/media/3o7TKSjRrfIPjeiVyM/giphy.gif',
    'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM',
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  [
    'https://i.giphy.com/media/6zwCn1vbgaYZDVnQt2/giphy.webp',
    'https://giphy.com/embed/6zwCn1vbgaYZDVnQt2',
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/giphy.webp',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  [
    'https://media.giphy.com/media/3b9GWF0yLrsVj7vd9i/giphy-downsized.gif',
    'https://giphy.com/embed/3b9GWF0yLrsVj7vd9i',
  ],
  [
    'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q/3o7TKMt1VVNkHV2PaE/200w.webp',
    'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
  ],
  ['https://i.giphy.com/6zwCn1vbgaYZDVnQt2.gif', 'https://giphy.com/embed/6zwCn1vbgaYZDVnQt2'],
  ['https://media.giphy.com/6zwCn1vbgaYZDVnQt2.gif', 'https://giphy.com/embed/6zwCn1vbgaYZDVnQt2'],
  ['https://i.giphy.com/6zwCn1vbgaYZDVnQt2.webp', 'https://giphy.com/embed/6zwCn1vbgaYZDVnQt2'],
  [
    'http://giphy.com/embed/3o6vXH7qktAzV4fJss?html5=true',
    'https://giphy.com/embed/3o6vXH7qktAzV4fJss',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://giphy.com/EMBED/3o7TKSjRrfIPjeiVyM', 'https://giphy.com/embed/3o7TKSjRrfIPjeiVyM'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
    'https://giphy.com/gifs/3o7TKMt1VVNkHV2PaE',
  ],
]

describe('giphy', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(giphy, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(giphy.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(giphy, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(giphy.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(giphy, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(giphy, [value, expected], true)
    })
  })
})
