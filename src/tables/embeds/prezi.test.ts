import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { prezi } from './prezi.js'

const embedCases: Array<EmbedCase> = [
  ['https://prezi.com/v/embed/q88cqSPKvGcJH9t97Nmm/', 'video', { id: 'q88cqSPKvGcJH9t97Nmm' }],
  ['https://prezi.com/v/view/q88cqSPKvGcJH9t97Nmm/', 'video', { id: 'q88cqSPKvGcJH9t97Nmm' }],
  ['https://prezi.com/p/n3rtkeyhvckt/embed', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/p/px__0uiyxndk/embed', 'presentation', { id: 'px__0uiyxndk' }],
  ['https://prezi.com/p/hmql6k-ryv21/embed', 'presentation', { id: 'hmql6k-ryv21' }],
  [
    'https://prezi.com/p/1V9KGplGyVkwW3H8OaaA/embed',
    'presentation',
    { id: '1V9KGplGyVkwW3H8OaaA' },
  ],
  [
    'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/embed',
    'presentation',
    { id: 'AmsY8GrnVuyJbYDH8QXI' },
  ],
  [
    'https://prezi.com/p/embed/1V9KGplGyVkwW3H8OaaA/',
    'presentation',
    { id: '1V9KGplGyVkwW3H8OaaA' },
  ],
  ['https://prezi.com/embed/n3rtkeyhvckt/', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/p/n3rtkeyhvckt/', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/', 'presentation', { id: 'AmsY8GrnVuyJbYDH8QXI' }],
  [
    'https://prezi.com/n3rtkeyhvckt/gateau-fondant-au-chocolat-sans-beurre/',
    'presentation',
    { id: 'n3rtkeyhvckt', slug: 'gateau-fondant-au-chocolat-sans-beurre' },
  ],
  ['https://prezi.com/p/..%2Fx/embed', 'presentation', { id: '../x' }],
  ['https://prezi.com/pricing/business/', 'presentation', { id: 'pricing', slug: 'business' }],
  ['https://prezi.com/i/embed/9rZzVvgrtTrThSwtXks2', 'design', { id: '9rZzVvgrtTrThSwtXks2' }],
  [
    'https://prezi-nocookies.com/i/embed/9rZzVvgrtTrThSwtXks2',
    'design',
    { id: '9rZzVvgrtTrThSwtXks2' },
  ],
  ['https://prezi.com/p/4xfp2m59f3oo/homocystinuria/', 'presentation', { id: '4xfp2m59f3oo' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.prezi.com/p/n3rtkeyhvckt/embed', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/P/n3rtkeyhvckt/EMBED', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/p/n3rtkeyhvckt/embed/', 'presentation', { id: 'n3rtkeyhvckt' }],
  ['https://prezi.com/p/embed/07fqanglwhcw', 'presentation', { id: '07fqanglwhcw' }],
  ['https://prezi.com/V/EMBED/q88cqSPKvGcJH9t97Nmm', 'video', { id: 'q88cqSPKvGcJH9t97Nmm' }],
  ['https://prezi.com/i/embed/9rZzVvgrtTrThSwtXks2/', 'design', { id: '9rZzVvgrtTrThSwtXks2' }],
]

const refusedEmbedValues: Array<string> = [
  'http://prezi.com/bin/preziloader.swf',
  'https://prezi.com/p/edit/4xfp2m59f3oo/',
  'https://prezi.com/p/auth/login/',
  'https://prezi.com/p/AmsY8GrnVuyJbYDH8QXI/homocystinuria/',
  'https://prezi.com/v/watch/q88cqSPKvGcJH9t97Nmm/',
  'https://prezi.com/x/AmsY8GrnVuyJbYDH8QXI/embed',
  'https://prezi.com/x/embed/07fqanglwhcw/',
  'https://prezi-nocookies.com/i/embed/',
  'https://prezi-nocookies.com/i/view/9rZzVvgrtTrThSwtXks2',
  'https://prezi-nocookies.com/x/i/embed/9rZzVvgrtTrThSwtXks2',
  'https://evil.test/p/n3rtkeyhvckt/embed',
  'https://prezi.com.evil.test/p/n3rtkeyhvckt/embed',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://prezi.com/embed/n3rtkeyhvckt/?bgcolor=ffffff&lock_to_path=0&autoplay=0&autohide_ctrls=0#',
    'https://prezi.com/p/n3rtkeyhvckt/embed',
  ],
  [
    'https://prezi.com/embed/px__0uiyxndk/?bgcolor=ffffff&landing_data=bHVZ&landing_sign=8-HO',
    'https://prezi.com/p/px__0uiyxndk/embed',
  ],
  [
    'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/embed',
    'https://prezi.com/p/AmsY8GrnVuyJbYDH8QXI/embed',
  ],
  [
    'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/',
    'https://prezi.com/p/AmsY8GrnVuyJbYDH8QXI/embed',
  ],
  [
    'https://prezi.com/n3rtkeyhvckt/gateau-fondant-au-chocolat-sans-beurre/',
    'https://prezi.com/p/n3rtkeyhvckt/embed',
  ],
  [
    'https://prezi.com/v/view/q88cqSPKvGcJH9t97Nmm/',
    'https://prezi.com/v/embed/q88cqSPKvGcJH9t97Nmm/',
  ],
  [
    'https://prezi-nocookies.com/i/embed/9rZzVvgrtTrThSwtXks2?parent_url=https%3A%2F%2Fexample.com%2Fpost',
    'https://prezi.com/i/embed/9rZzVvgrtTrThSwtXks2',
  ],
  ['https://prezi.com/p/4xfp2m59f3oo/homocystinuria/', 'https://prezi.com/p/4xfp2m59f3oo/embed'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://www.prezi.com/P/n3rtkeyhvckt/EMBED/', 'https://prezi.com/p/n3rtkeyhvckt/embed'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://prezi.com/v/embed/q88cqSPKvGcJH9t97Nmm/',
    'https://prezi.com/v/view/q88cqSPKvGcJH9t97Nmm/',
  ],
  [
    'https://prezi.com/p/AmsY8GrnVuyJbYDH8QXI/embed',
    'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/',
  ],
  [
    'https://prezi.com/view/1V9KGplGyVkwW3H8OaaA/embed',
    'https://prezi.com/view/1V9KGplGyVkwW3H8OaaA/',
  ],
  ['https://prezi.com/embed/AmsY8GrnVuyJbYDH8QXI/', 'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/'],
  ['https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/', 'https://prezi.com/view/AmsY8GrnVuyJbYDH8QXI/'],
  ['https://prezi.com/p/n3rtkeyhvckt/embed', 'https://prezi.com/p/n3rtkeyhvckt/'],
  ['https://prezi.com/embed/px__0uiyxndk/', 'https://prezi.com/p/px__0uiyxndk/'],
  ['https://prezi.com/view/n3rtkeyhvckt/', 'https://prezi.com/p/n3rtkeyhvckt/'],
  [
    'https://prezi.com/n3rtkeyhvckt/gateau-fondant-au-chocolat-sans-beurre/',
    'https://prezi.com/p/n3rtkeyhvckt/',
  ],
  ['https://prezi.com/p/4xfp2m59f3oo/homocystinuria/', 'https://prezi.com/p/4xfp2m59f3oo/'],
]

const embedPageReadCases: Array<[string, Record<string, string>]> = [
  ['https://prezi.com/p/4xfp2m59f3oo/homocystinuria/', { id: '4xfp2m59f3oo' }],
]

const refusedPageValues: Array<string> = [
  'https://prezi.com/p/edit/4xfp2m59f3oo/',
  'https://prezi.com/p/auth/login/',
  'https://prezi.com/p/n3rtkeyhvckt/embed',
  'https://prezi.com/P/n3rtkeyhvckt/EMBED/',
]

describe('prezi', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(prezi, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(prezi.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(prezi, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(prezi.getPageUrl(value)).toBe(expected)
  })

  it.each(embedPageReadCases)('should read the page %s', (value, expected) => {
    const read = prezi.readPageUrl(value)

    expect(read?.values).toMatchObject(expected)
  })

  it.each(refusedPageValues)('should read no page from %s', (value) => {
    expect(prezi.readPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(prezi, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(prezi, [value, expected], true)
    })
  })
})
