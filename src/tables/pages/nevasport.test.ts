import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { nevasport } from './nevasport.js'

const pageCases: Array<PageCase> = [
  ['https://www.nevasport.com/blogs/', 'blogs', { scheme: 'https' }],
  ['https://www.nevasport.com/blogs/pagina/2/', 'blogs', { scheme: 'https' }],
  ['https://www.nevasport.com/feeds.php?from=blogs', 'blogs', { scheme: 'https' }],
  ['https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057', 'blogs', { scheme: 'https' }],
  ['https://www.nevasport.com/focas/', 'blog', { blog: 'focas', scheme: 'https' }],
  [
    'https://www.nevasport.com/focas/art/52367/La-octava-regla-del-Club-de-la-Lucha-es/',
    'blog',
    { blog: 'focas', scheme: 'https' },
  ],
  [
    'https://www.nevasport.com/blog.nevasport/',
    'blog',
    { blog: 'blog.nevasport', scheme: 'https' },
  ],
  ['https://www.nevasport.com/perfil/joseba/', 'member', { username: 'joseba', scheme: 'https' }],
  [
    'https://www.nevasport.com/perfil/joseba/articulos/',
    'member',
    { username: 'joseba', scheme: 'https' },
  ],
  ['https://www.nevasport.com/phorum/', 'forum', { scheme: 'https' }],
  ['https://www.nevasport.com/phorum/read.php?11,4698618,4714962', 'forum', { scheme: 'https' }],
  ['https://www.nevasport.com/', 'home', { scheme: 'https' }],
  ['https://www.nevasport.com/login.php', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.nevasport.com/focas', 'blog', { blog: 'focas', scheme: 'https' }],
  ['https://nevasport.com/focas/', 'blog', { blog: 'focas', scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.nevasport.com/feeds.php?from=blogs&id_blogs=1057',
    'https://www.nevasport.com/blogs/',
  ],
  [
    'https://www.nevasport.com/focas/art/52367/La-octava-regla-del-Club-de-la-Lucha-es/',
    'https://www.nevasport.com/focas/',
  ],
]

const edgePageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.nevasport.com/focas', 'https://www.nevasport.com/focas/'],
]

describe('nevasport', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(nevasport, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(nevasport, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(nevasport, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainUrl(nevasport, [value, expected], true)
      })
    })
  })
})
