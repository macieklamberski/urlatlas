import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { seesaa } from './seesaa.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.seesaa.net/',
    'blog',
    { blog: 'example', domain: 'seesaa.net', scheme: 'https' },
  ],
  [
    'https://example.seesaa.net/article/1.html',
    'blog',
    { blog: 'example', domain: 'seesaa.net', scheme: 'https' },
  ],
  [
    'https://example.seesaa.space/',
    'blog',
    { blog: 'example', domain: 'seesaa.space', scheme: 'https' },
  ],
  ['http://example.stablo.jp/', 'blog', { blog: 'example', domain: 'stablo.jp', scheme: 'http' }],
  ['https://example.xblog.jp/', 'blog', { blog: 'example', domain: 'xblog.jp', scheme: 'https' }],
  ['https://example.iiblog.jp/', 'blog', { blog: 'example', domain: 'iiblog.jp', scheme: 'https' }],
  [
    'https://example.sokuho.org/',
    'blog',
    { blog: 'example', domain: 'sokuho.org', scheme: 'https' },
  ],
  [
    'https://example.gurume.net/',
    'blog',
    { blog: 'example', domain: 'gurume.net', scheme: 'https' },
  ],
  ['https://example.ryokou.me/', 'blog', { blog: 'example', domain: 'ryokou.me', scheme: 'https' }],
  [
    'https://example.yarikomi.org/',
    'blog',
    { blog: 'example', domain: 'yarikomi.org', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://seesaa.net/',
  'https://seesaa.space/',
  'https://www.seesaa.net/',
  'https://example.up.seesaa.net/image/photo.jpg',
  'https://blog.example.seesaa.net/',
  'https://example.exblog.jp/',
  'https://example.com/',
]

describe('seesaa', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(seesaa, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(seesaa.readUrl(value)).toBeUndefined()
  })
})
