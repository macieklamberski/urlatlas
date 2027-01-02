import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { toonpool } from './toonpool.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.toonpool.com/artists/Erl_64',
    'artist',
    { artist: 'Erl', artistId: '64', scheme: 'https' },
  ],
  [
    'https://www.toonpool.com/artists/waldemar_kazak_12',
    'artist',
    { artist: 'waldemar_kazak', artistId: '12', scheme: 'https' },
  ],
  [
    'https://de.toonpool.com/artists/Erl_64',
    'artist',
    { artist: 'Erl', artistId: '64', scheme: 'https', host: 'de.toonpool.com' },
  ],
  [
    'https://www.toonpool.com/collection?page=gallery&cid=1273',
    'collection',
    { collectionId: '1273', scheme: 'https' },
  ],
  [
    'https://fr.toonpool.com/collection?page=gallery&cid=1273',
    'collection',
    { collectionId: '1273', scheme: 'https', host: 'fr.toonpool.com' },
  ],
  ['https://www.toonpool.com/collection?page=new', 'home', { page: 'new', scheme: 'https' }],
  [
    'https://fr.toonpool.com/collection?page=new',
    'home',
    { page: 'new', scheme: 'https', host: 'fr.toonpool.com' },
  ],
  ['https://www.toonpool.com/artists/waldemar_kazak', 'home', { scheme: 'https' }],
  ['https://www.toonpool.com/', 'home', { scheme: 'https' }],
  ['https://de.toonpool.com/', 'home', { scheme: 'https', host: 'de.toonpool.com' }],
  ['https://www.toonpool.com/feeds/artists/Erl', 'home', { scheme: 'https' }],
  [
    'https://de.toonpool.com/feeds/artists/Erl',
    'home',
    { scheme: 'https', host: 'de.toonpool.com' },
  ],
  [
    'https://www.toonpool.com/feeds/collections/1273',
    'collection',
    { collectionId: '1273', scheme: 'https' },
  ],
  [
    'https://de.toonpool.com/feeds/collections/1273',
    'collection',
    { collectionId: '1273', scheme: 'https', host: 'de.toonpool.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.toonpool.com/feeds/collections/1273/',
    'collection',
    { collectionId: '1273', scheme: 'https' },
  ],
  [
    'https://toonpool.com/artists/Erl_64',
    'artist',
    { artist: 'Erl', artistId: '64', scheme: 'https' },
  ],
  [
    'https://www.toonpool.com/Artists/Erl_64',
    'artist',
    { artist: 'Erl', artistId: '64', scheme: 'https' },
  ],
]

describe('toonpool', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(toonpool, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(toonpool, [value, key, params], true)
    })
  })
})
