import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { flickr, isFlickrNsid } from './flickr.js'

const pageCases: Array<PageCase> = [
  ['https://flickr.com/photos/tags/cats', 'tag', { tags: 'cats' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.flickr.com/Photos/alice', 'photostream', { userId: 'alice' }],
  ['https://www.flickr.com/help/forum/en-us/', 'forum', {}],
  ['https://www.flickr.com/Help/forum/en-us/', 'forum', {}],
  ['https://flickr.com/Photos/tags/cats', 'tag', { tags: 'cats' }],
  ['https://www.flickr.com/photos/tags/rock&roll', 'tag', { tags: 'rock&roll' }],
  ['https://www.flickr.com/photos/tags/c%2B%2B', 'tag', { tags: 'c++' }],
  ['https://www.flickr.com/photos/87654321@N07', 'photostream', { userId: '87654321@N07' }],
  ['https://flickr.com/photos/alice/', 'photostream', { userId: 'alice' }],
  ['https://www.flickr.com/photos/tags/', 'tags', {}],
  ['https://www.flickr.com/photos/tags', 'tags', {}],
  ['https://www.flickr.com/photos/87654321@N07/favorites', 'favorites', { userId: '87654321@N07' }],
  [
    'https://www.flickr.com/photos/87654321@N07/Favorites/page2',
    'favorites',
    { userId: '87654321@N07' },
  ],
  ['https://www.flickr.com/photos/alice/albums', 'albums', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/Albums/', 'albums', { userId: 'alice' }],
  [
    'https://www.flickr.com/photos/alice/albums/72177720335744738',
    'album',
    { userId: 'alice', set: '72177720335744738' },
  ],
  [
    'https://www.flickr.com/photos/alice/sets/72177720335744738/',
    'album',
    { userId: 'alice', set: '72177720335744738' },
  ],
  [
    'https://www.flickr.com/photos/87654321@N07/tags/c%2B%2B/',
    'userTag',
    { userId: '87654321@N07', tags: 'c++' },
  ],
  ['https://www.flickr.com/photos/alice/galleries', 'galleries', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/53012345678', 'subpage', { userId: 'alice' }],
  ['https://www.flickr.com/photos/alice/sets', 'subpage', { userId: 'alice' }],
  ['https://www.flickr.com/people/nasahqphoto/', 'profile', { userId: 'nasahqphoto' }],
  ['https://www.flickr.com/people/35067687@N04/', 'profile', { userId: '35067687@N04' }],
  ['https://www.flickr.com/groups/42097308@N00/', 'group', { id: '42097308@N00' }],
  ['https://www.flickr.com/groups/flickrcentral/', 'group', { id: 'flickrcentral' }],
  ['https://www.flickr.com/groups/flickrcentral/pool/', 'group-pool', { id: 'flickrcentral' }],
  [
    'https://www.flickr.com/groups/flickrcentral/discuss/',
    'group-discuss',
    { id: 'flickrcentral' },
  ],
  ['https://www.flickr.com/Groups/42097308@N00/members', 'group', { id: '42097308@N00' }],
  ['https://www.flickr.com/groups/42097308@N00/pool/', 'group-pool', { id: '42097308@N00' }],
  ['https://www.flickr.com/groups/42097308@N00/Discuss', 'group-discuss', { id: '42097308@N00' }],
]

const refusedPageValues: Array<string> = [
  'https://www.flickr.com',
  'https://www.flickr.com/explore',
  'https://www.flickr.com/help/forums',
  'https://www.flickr.com/people/nasahqphoto/contacts/',
  'https://api.flickr.com/photos/alice',
  'https://flickr.com.example.com/photos/alice',
]

const nsids: Array<string> = ['12345678@N00', '98765432@N07']

const pathAliases: Array<string> = ['alice', '12345678', '12345678@n00']

describe('isFlickrNsid', () => {
  it.each(nsids)('should return true for %s', (value) => {
    expect(isFlickrNsid(value)).toBe(true)
  })

  it.each(pathAliases)('should return false for %s', (value) => {
    expect(isFlickrNsid(value)).toBe(false)
  })
})

describe('flickr', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.flickr.com/Photos/alice'
    const page = flickr.readUrl(value)

    expect(page?.key).toBe('photostream')
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(flickr, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(flickr.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(flickr, [value, key, params], true)
    })
  })
})
