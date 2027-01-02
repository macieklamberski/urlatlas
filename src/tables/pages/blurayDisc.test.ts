import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { blurayDisc } from './blurayDisc.js'

const pageCases: Array<PageCase> = [
  ['https://bluray-disc.de/', 'home', {}],
  ['https://bluray-disc.de/blulife/blog/charlys-tante', 'blog', { user: 'charlys-tante' }],
  [
    'https://bluray-disc.de/blulife/blog/charlys-tante/22522-avatar-3-fire-and-ashes',
    'blog',
    { user: 'charlys-tante' },
  ],
  ['https://bluray-disc.de/blulife/blog/10361?categorie=21407', 'blog', { userId: '10361' }],
  [
    'https://bluray-disc.de/blulife/blog/10361/22522-avatar-3-fire-and-ashes',
    'blog',
    { userId: '10361' },
  ],
  ['https://bluray-disc.de/rss.php?type=blog&uid=10361', 'blog', { userId: '10361' }],
  ['https://bluray-disc.de/blulife/profil/charlys-tante', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://bluray-disc.de/blulife/blog/Charlys-Tante/', 'blog', { user: 'charlys-tante' }],
  ['https://bluray-disc.de/blulife/blog/10361/', 'blog', { userId: '10361' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://bluray-disc.de/rss.php?type=blog&uid=10361',
    'https://bluray-disc.de/blulife/blog/10361',
  ],
  [
    'https://bluray-disc.de/blulife/blog/Charlys-Tante?categorie=164920',
    'https://bluray-disc.de/blulife/blog/charlys-tante',
  ],
  ['https://bluray-disc.de/blulife/profil/charlys-tante', 'https://bluray-disc.de/'],
]

describe('blurayDisc', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(blurayDisc, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(blurayDisc, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(blurayDisc.getMainUrl(value)).toBe(expected)
  })
})
