import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { artstation } from './artstation.js'

const pageCases: Array<PageCase> = [
  ['https://artist.artstation.com/', 'profile', { username: 'artist' }],
  ['https://alice.artstation.com/albums/all', 'profile', { username: 'alice' }],
  ['https://artstation.com/user', 'profile', { username: 'user' }],
  ['https://artstation.com', 'artwork', {}],
  ['https://www.artstation.com/artwork.rss', 'artwork', {}],
  ['https://www.artstation.com/artwork.rss?sorting=latest', 'artwork', {}],
  ['https://www.artstation.com/alice.rss', 'profile', { username: 'alice' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.artstation.com/artist', 'profile', { username: 'artist' }],
  ['https://www.artstation.com/alice/albums/all', 'profile', { username: 'alice' }],
  ['https://www.artstation.com/caf%C3%A9', 'profile', { username: 'café' }],
  ['https://www.artstation.com/', 'artwork', {}],
  ['https://www.artstation.com/artwork', 'artwork', {}],
  ['https://www.artstation.com/artwork/XnYlQm', 'project', { artworkId: 'XnYlQm' }],
  ['https://www.artstation.com/artwork/', 'artwork', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.artstation.com/robots.txt',
  'https://a.b.artstation.com/',
  'https://www.alice.artstation.com/',
  'https://example.com/artist',
]

describe('artstation', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.artstation.com/Artwork'
    const expected = 'artwork'
    const page = artstation.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(artstation, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(artstation.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(artstation, [value, key, params], true)
    })
  })
})
