import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { comicfury } from './comicfury.js'

const pageCases: Array<PageCase> = [
  ['https://comicfury.com/comicprofile.php?url=bobcomic', 'profile', { comic: 'bobcomic' }],
  ['https://comicfury.com/read/alicecomic/comics/1', 'reader', { comic: 'alicecomic' }],
  ['https://comicfury.com/read/alicecomic/archive', 'reader', { comic: 'alicecomic' }],
  [
    'https://carolcomic.thecomicseries.com/',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicseries.com', scheme: 'https' },
  ],
  [
    'https://carolcomic.thecomicstrip.org/',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicstrip.org', scheme: 'https' },
  ],
  [
    'https://carolcomic.the-comic.org/comics/1',
    'comic',
    { comic: 'carolcomic', domain: 'the-comic.org', scheme: 'https' },
  ],
  [
    'https://carolcomic.webcomic.ws/archive',
    'comic',
    { comic: 'carolcomic', domain: 'webcomic.ws', scheme: 'https' },
  ],
  [
    'https://carolcomic.cfw.me/',
    'comic',
    { comic: 'carolcomic', domain: 'cfw.me', scheme: 'https' },
  ],
  [
    'http://alice.thecomicseries.com/comics/1',
    'comic',
    { comic: 'alice', domain: 'thecomicseries.com', scheme: 'http' },
  ],
  [
    'https://carolcomic.thecomicstrip.org/comics/1',
    'comic',
    { comic: 'carolcomic', domain: 'thecomicstrip.org', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.comicfury.com/read/alicecomic', 'reader', { comic: 'alicecomic' }],
]

const refusedPageValues: Array<string> = [
  'https://www.thecomicseries.com/',
  'https://a.carolcomic.thecomicseries.com/',
  'https://comicfury.com/comicprofile.php',
  'https://comicfury.com/comicprofile.php?url=example.com%2Fpath',
  'https://comicfury.com/read/example.com',
  'https://comicfury.com/forum/read/carolcomic',
  'https://comicfury.com/forum/comicprofile.php?url=carolcomic',
  'https://comicfury.com/search.php',
  'https://example.com/read/carolcomic',
  'https://example.com/',
  'https://carol_comic.thecomicseries.com/',
  'https://thecomicseries.com/',
]

describe('comicfury', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(comicfury, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(comicfury.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://comicfury.com/Comicprofile.php?url=bobcomic'
    const page = comicfury.readUrl(value)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(comicfury, [value, key, params], true)
    })
  })
})
