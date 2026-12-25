import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pukiwiki } from './pukiwiki.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'http://example.com/wiki/skin/pukiwiki.css',
    'skin-stylesheet',
    { scheme: 'http', host: 'example.com', base: ['wiki'] },
  ],
  [
    'http://example.com/skin/pukiwiki.css.php?charset=Shift_JIS',
    'skin-stylesheet',
    { scheme: 'http', host: 'example.com' },
  ],
  [
    'http://example.com/css/pukiwiki.css',
    'stylesheet',
    { scheme: 'http', host: 'example.com', base: ['css'] },
  ],
  ['http://example.com/pukiwiki.css.php', 'stylesheet', { scheme: 'http', host: 'example.com' }],
  [
    'http://example.com/wiki/skin/default.css',
    'skin',
    { scheme: 'http', host: 'example.com', base: ['wiki'] },
  ],
  ['http://example.com/wiki/FrontPage/', 'page', { scheme: 'http', host: 'example.com' }],
  ['http://example.com/wiki/', 'page', { scheme: 'http', host: 'example.com' }],
  ['http://example.com/wiki/FrontPage', 'page', { scheme: 'http', host: 'example.com' }],
  [
    'http://example.com/wiki/dtm.php?FrontPage',
    'script',
    { scheme: 'http', host: 'example.com', base: ['wiki'], script: 'dtm.php', page: 'FrontPage' },
  ],
  [
    'http://example.com/wiki/dtm.php',
    'script',
    { scheme: 'http', host: 'example.com', base: ['wiki'], script: 'dtm.php' },
  ],
  ['https://example.com/', 'script', { scheme: 'https', host: 'example.com' }],
  [
    'http://example.com/index.php',
    'script',
    { scheme: 'http', host: 'example.com', script: 'index.php' },
  ],
  ['http://example.org/', 'script', { scheme: 'http', host: 'example.org' }],
  [
    'http://example.com/examplewiki/index.php?FrontPage',
    'script',
    {
      scheme: 'http',
      host: 'example.com',
      base: ['examplewiki'],
      script: 'index.php',
      page: 'FrontPage',
    },
  ],
]

describe('pukiwiki', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(pukiwiki, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'http://example.com/wiki/Skin/pukiwiki.css'
    const options = { isAnyHost: true }
    const page = pukiwiki.readUrl(value, options)

    expect(page?.key).toBe('skin-stylesheet')
    expect(page?.isLenientMatch).toBe(true)
  })
})
