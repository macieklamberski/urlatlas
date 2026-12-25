import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectSchemeRead } from '../../platforms/cases.js'
import { itchio } from './itchio.js'

const pageCases: Array<PageCase> = [
  [
    'https://itch.io/games/tag-horror/tag-pixel-art',
    'listing',
    { filters: ['tag-horror', 'tag-pixel-art'] },
  ],
  ['https://itch.io/games/newest/tag-horror', 'tag', { sort: 'newest', tag: 'horror' }],
  [
    'https://creator.itch.io/mygame',
    'game',
    { creator: 'creator', domain: 'itch.io', game: 'mygame', scheme: 'https' },
  ],
  [
    'https://creator.itch.io/',
    'creator',
    { creator: 'creator', domain: 'itch.io', scheme: 'https' },
  ],
  ['https://itch.io/games/by-creator', 'creator', { creator: 'creator' }],
  ['https://itch.io/games/tag-horror', 'tag', { tag: 'horror' }],
  ['https://itch.io/games/platform-linux', 'platform', { platform: 'linux' }],
  ['https://itch.io/games/genre-action', 'genre', { genre: 'action' }],
  ['https://itch.io/games/made-with-godot', 'madeWith', { engine: 'godot' }],
  ['https://itch.io/games/newest', 'games', { sort: 'newest' }],
  ['https://itch.io/games', 'games', {}],
  ['https://itch.io/devlogs', 'devlogs', {}],
  ['https://itch.io/blog', 'home', {}],
  ['https://itch.io/tools', 'section', { section: 'tools' }],
  ['https://itch.io/', 'home', {}],
  ['https://itch.io/games/newest/tag-foo.bar', 'tag', { sort: 'newest', tag: 'foo.bar' }],
  ['https://itch.io/games/platform-foo.bar', 'platform', { platform: 'foo.bar' }],
  ['https://itch.io/games/genre-foo.bar', 'genre', { genre: 'foo.bar' }],
  ['https://itch.io/games/made-with-foo.bar', 'madeWith', { engine: 'foo.bar' }],
  ['https://itch.io/games/newest.html', 'home', {}],
  ['https://itch.io/tools.html', 'home', {}],
  [
    'https://creator.itch.io/my.game',
    'game',
    { creator: 'creator', domain: 'itch.io', game: 'my.game', scheme: 'https' },
  ],
  ['https://alice.itch.io', 'creator', { creator: 'alice', domain: 'itch.io', scheme: 'https' }],
  [
    'https://alice.itch.io/x-moon',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'https' },
  ],
  ['https://itch.io/games/newest/by-alice', 'creator', { sort: 'newest', creator: 'alice' }],
  [
    'https://bob.itch.io/a-tavern-for-tea',
    'game',
    { creator: 'bob', domain: 'itch.io', game: 'a-tavern-for-tea', scheme: 'https' },
  ],
  [
    'https://alice.itch.io/x-moon/devlog',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'https' },
  ],
  [
    'http://alice.itch.io/x-moon',
    'game',
    { creator: 'alice', domain: 'itch.io', game: 'x-moon', scheme: 'http' },
  ],
  ['https://alice.itch.io/', 'creator', { creator: 'alice', domain: 'itch.io', scheme: 'https' }],
  ['https://itch.io/games/by-alice', 'creator', { creator: 'alice' }],
  ['https://itch.io/games/platform-web', 'platform', { platform: 'web' }],
  ['https://itch.io/games/genre-puzzle', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/games/made-with-unity', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/games/released', 'games', { sort: 'released' }],
  ['https://itch.io/games/in-development', 'games', { sort: 'in-development' }],
  ['https://itch.io/Blog', 'home', {}],
  ['https://itch.io/games/top-rated', 'games', { sort: 'top-rated' }],
  ['https://itch.io/games/Top-Rated', 'games', { sort: 'Top-Rated' }],
  ['https://itch.io/games/free', 'games', { sort: 'free' }],
  ['https://itch.io/Tools', 'section', { section: 'Tools' }],
  ['https://itch.io/game-assets', 'section', { section: 'game-assets' }],
  ['https://itch.io/soundtracks', 'section', { section: 'soundtracks' }],
  [
    'https://itch.io/games/top-rated/tag-pixel-art.xml',
    'tag',
    { sort: 'top-rated', tag: 'pixel-art' },
  ],
  ['https://itch.io/games/newest/tag-foo.bar.xml', 'tag', { sort: 'newest', tag: 'foo.bar' }],
  ['https://itch.io/games/newest/by-alice.xml', 'creator', { sort: 'newest', creator: 'alice' }],
  ['https://itch.io/games/by-alice.xml', 'creator', { creator: 'alice' }],
  [
    'https://itch.io/games/genre-puzzle/tag-horror.xml',
    'listing',
    { filters: ['genre-puzzle', 'tag-horror'] },
  ],
  ['https://itch.io/games/platform-web.xml', 'platform', { platform: 'web' }],
  ['https://itch.io/games/genre-puzzle.xml', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/games/made-with-unity.xml', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/games/newest.xml', 'games', { sort: 'newest' }],
  ['https://itch.io/games.xml', 'games', {}],
  ['https://itch.io/devlogs.xml', 'devlogs', {}],
  ['https://itch.io/tools.xml', 'section', { section: 'tools' }],
  ['https://itch.io/games/tag-caf%C3%A9', 'tag', { tag: 'café' }],
  ['https://itch.io/games/featured', 'games', { sort: 'featured' }],
  ['https://itch.io/game-mods', 'section', { section: 'game-mods' }],
  [
    'https://itch.io/games/tag-horror%2Fgore/tag-pixel-art',
    'listing',
    { filters: ['tag-horror/gore', 'tag-pixel-art'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.itch.io/games', 'games', {}],
  ['https://itch.io/Games/by-alice', 'creator', { creator: 'alice' }],
  ['https://itch.io/Games/tag-horror', 'tag', { tag: 'horror' }],
  ['https://itch.io/Games/platform-web', 'platform', { platform: 'web' }],
  ['https://itch.io/Games/genre-puzzle', 'genre', { genre: 'puzzle' }],
  ['https://itch.io/Games/made-with-unity', 'madeWith', { engine: 'unity' }],
  ['https://itch.io/Games/newest', 'games', { sort: 'newest' }],
  ['https://itch.io/Games', 'games', {}],
  ['https://itch.io/games/', 'games', {}],
  ['https://itch.io/Devlogs', 'devlogs', {}],
  ['https://itch.io/devlogs/', 'devlogs', {}],
  ['https://www.itch.io/', 'home', {}],
  ['https://www.itch.io/games/tag-horror.xml', 'tag', { tag: 'horror' }],
  ['http://www.itch.io/games/free/tag-anime.xml', 'tag', { sort: 'free', tag: 'anime' }],
]

const refusedPageValues: Array<string> = [
  'https://a.b.itch.io/',
  'https://example.com/',
  'https://example.com',
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://itch.io/games.xml', 'https://itch.io/games'],
  ['https://itch.io/devlogs.xml', 'https://itch.io/devlogs'],
  ['https://itch.io/tools.xml', 'https://itch.io/tools'],
  ['https://itch.io/games/newest.xml', 'https://itch.io/games/newest'],
  ['https://itch.io/games/newest/tag-horror.xml', 'https://itch.io/games/newest/tag-horror'],
  ['https://itch.io/games/newest/by-alice.xml', 'https://itch.io/games/newest/by-alice'],
  [
    'https://itch.io/games/tag-horror/tag-pixel-art.xml',
    'https://itch.io/games/tag-horror/tag-pixel-art',
  ],
  ['https://itch.io/games/by-alice.xml', 'https://itch.io/games/by-alice'],
  ['https://itch.io/games/tag-horror.xml', 'https://itch.io/games/tag-horror'],
  ['https://itch.io/games/platform-web.xml', 'https://itch.io/games/platform-web'],
  ['https://itch.io/games/genre-puzzle.xml', 'https://itch.io/games/genre-puzzle'],
  ['https://itch.io/games/made-with-unity.xml', 'https://itch.io/games/made-with-unity'],
]

describe('itchio', () => {
  it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
    expectMainUrl(itchio, [value, expected], false)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(itchio, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(itchio.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://itch.io/Games/tag-horror/tag-pixel-art'
    const page = itchio.readUrl(value)

    expect(page?.key).toBe('listing')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(itchio, [value, key, params], true)
    })
  })
})
