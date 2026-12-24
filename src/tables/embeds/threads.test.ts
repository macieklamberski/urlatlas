import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { threads } from './threads.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embed/',
    'post',
    { handle: 'jeremyburge', id: 'DM1953uN6IJ' },
  ],
  ['https://www.threads.com/t/DM1953uN6IJ/embed/', 'post', { id: 'DM1953uN6IJ' }],
  [
    'https://threads.net/@angelo.stavrow/post/C3ajwbiu4LX/embed/',
    'post',
    { scheme: 'https', host: 'threads.net', handle: 'angelo.stavrow', id: 'C3ajwbiu4LX' },
  ],
  [
    'https://threads.com/@weddiary_1/post/C9EFD0pohZl',
    'post',
    { scheme: 'https', host: 'threads.com', handle: 'weddiary_1', id: 'C9EFD0pohZl' },
  ],
  [
    'https://threads.net/t/Cu0kxb8vjmv',
    'post',
    { scheme: 'https', host: 'threads.net', id: 'Cu0kxb8vjmv' },
  ],
  ['https://www.threads.com/t/DESe-NpSEEw/embed/', 'post', { id: 'DESe-NpSEEw' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.threads.net/t/DESe-NpSEEw/embed',
    'post',
    { scheme: 'https', host: 'threads.net', id: 'DESe-NpSEEw' },
  ],
  [
    'https://www.threads.com/@nevillehobson/post/C_KYbQ2CraN',
    'post',
    { scheme: 'https', host: 'www.threads.com', handle: 'nevillehobson', id: 'C_KYbQ2CraN' },
  ],
  [
    'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embed',
    'post',
    { handle: 'jeremyburge', id: 'DM1953uN6IJ' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.threads.com/@jeremyburge',
  'https://www.threads.com/@jeremyburge/POST/DM1953uN6IJ/embed/',
  'https://www.threads.com/T/Cu0kxb8vjmv',
  'https://www.threads.com/@jeremyburge/reply/DM1953uN6IJ/embed/',
  'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embedx/',
  'https://www.threads.com/x/@jeremyburge/post/DM1953uN6IJ/embed/',
  'https://www.threads.com/embed.js',
  'https://evil.test/@jeremyburge/post/DM1953uN6IJ/embed/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://threads.com/@jeremyburge/post/DM1953uN6IJ/EMBED/',
    'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embed/',
  ],
  [
    'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embed/?theme=dark',
    'https://www.threads.com/@jeremyburge/post/DM1953uN6IJ/embed/',
  ],
  [
    'https://threads.com/@manindrapandey/post/DXmlOTVH4bT?xmt=AQF09CHgJ5soX_eAx9cQptztCEnU3H',
    'https://www.threads.com/@manindrapandey/post/DXmlOTVH4bT/embed/',
  ],
  [
    'http://threads.net/t/DUYfcCwDVYj?utm_source=th_embed&utm_campaign=threads_api',
    'https://www.threads.com/t/DUYfcCwDVYj/embed/',
  ],
  [
    'https://www.threads.com/@a%2Fb/post/..%2Fx/embed/',
    'https://www.threads.com/@a%2Fb/post/..%2Fx/embed/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.threads.net/@angelo.stavrow/post/C3ajwbiu4LX?utm_source=droppedbits',
    'https://www.threads.com/@angelo.stavrow/post/C3ajwbiu4LX/embed/',
  ],
  ['https://www.threads.net/t/DESe-NpSEEw/embed', 'https://www.threads.com/t/DESe-NpSEEw/embed/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.threads.com/@zuck/post/C8Qw1Xyz/embed/',
    'https://www.threads.com/@zuck/post/C8Qw1Xyz',
  ],
  ['https://www.threads.com/t/C8Qw1Xyz/embed/', 'https://www.threads.com/t/C8Qw1Xyz'],
]

describe('threads', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(threads, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(threads.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(threads, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(threads.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(threads, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(threads, [value, expected], true)
    })
  })
})
