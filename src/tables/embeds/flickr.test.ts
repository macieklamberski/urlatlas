import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { flickr } from './flickr.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.flickr.com/photos/_/54200280448/player/',
    'photo',
    { userId: '_', photoId: '54200280448' },
  ],
  [
    'https://flickr.com/photos/_/54200280448/player/',
    'photo',
    { host: 'flickr.com', userId: '_', photoId: '54200280448', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/20899351@N00/3786844985/in/photolist-6LCz5M/player/',
    'photo',
    {
      host: 'www.flickr.com',
      userId: '20899351@N00',
      photoId: '3786844985',
      context: 'photolist-6LCz5M',
      scheme: 'https',
    },
  ],
  [
    'https://www.flickr.com/photos/flickr/54200280448/player/c9321d3ab9/',
    'photo',
    {
      host: 'www.flickr.com',
      userId: 'flickr',
      photoId: '54200280448',
      secret: 'c9321d3ab9',
      scheme: 'https',
    },
  ],
  ['https://embedr.flickr.com/photos/54396892126', 'photo', { photoId: '54396892126' }],
  [
    'https://www.flickr.com/photos/53116286@N07/sets/72157627116531602',
    'album',
    { host: 'www.flickr.com', userId: '53116286@N07', set: '72157627116531602', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player',
    'album',
    { host: 'www.flickr.com', userId: '112691023@N04', set: '72157704164072492', scheme: 'https' },
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?group_id=&user_id=&set_id=72157613575700166&text=',
    'album',
    { host: 'www.flickr.com', set: '72157613575700166', scheme: 'http' },
  ],
  ['https://embedr.flickr.com/photosets/72157627116531602', 'album', { set: '72157627116531602' }],
  [
    'http://www.flickr.com/slideShow/index.gne?group_id=797770@N21&user_id=&set_id=&text=',
    'group',
    { host: 'www.flickr.com', groupId: '797770@N21', scheme: 'http' },
  ],
  ['https://embedr.flickr.com/groups/1753363@N23', 'group', { groupId: '1753363@N23' }],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=17367418@N03',
    'photostream',
    { host: 'www.flickr.com', userId: '17367418@N03', scheme: 'http' },
  ],
  [
    'https://embedr.flickr.com/photostreams/17367418@N03',
    'photostream',
    { userId: '17367418@N03' },
  ],
  ['https://www.flickr.com/photos/flickr/player', 'photostream', { userId: 'flickr' }],
  [
    'https://www.flickr.com/photos/romanista/51444344145',
    'photo',
    { host: 'www.flickr.com', userId: 'romanista', photoId: '51444344145', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/magnacasta/29729137680/in/album-72157671173657274',
    'photo',
    {
      host: 'www.flickr.com',
      userId: 'magnacasta',
      photoId: '29729137680',
      context: 'album-72157671173657274',
      scheme: 'https',
    },
  ],
  [
    'https://embedr.flickr.com/photos/54518210014?secret=0483ce805f&gp=817M8cnW6u',
    'photo',
    { photoId: '54518210014', secret: '0483ce805f', gp: '817M8cnW6u' },
  ],
  [
    'https://www.flickr.com/groups/340946@N24/pool',
    'group',
    { host: 'www.flickr.com', groupId: '340946@N24', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/corinnedangas/galleries/72157632398296719',
    'gallery',
    {
      host: 'www.flickr.com',
      owner: 'corinnedangas',
      galleryId: '72157632398296719',
      scheme: 'https',
    },
  ],
  [
    'https://embedr.flickr.com/galleries/199551882@N05-72157724600586866',
    'gallery',
    { owner: '199551882@N05', galleryId: '72157724600586866' },
  ],
  [
    'https://www.flickr.com/photos/17367418@N03',
    'photostream',
    { host: 'www.flickr.com', userId: '17367418@N03', scheme: 'https' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.flickr.com/photos/dublx/sets/72157623516208778/show/',
    'album',
    { host: 'www.flickr.com', userId: 'dublx', set: '72157623516208778', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/197910129@N04/albums/72177720334022027/',
    'album',
    { host: 'www.flickr.com', userId: '197910129@N04', set: '72177720334022027', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/groups/1753363@N23/pool/show/',
    'group',
    { host: 'www.flickr.com', groupId: '1753363@N23', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/17367418@N03/show/',
    'photostream',
    { host: 'www.flickr.com', userId: '17367418@N03', scheme: 'https' },
  ],
  [
    'https://www.flickr.com/photos/flickr/show/',
    'photostream',
    { host: 'www.flickr.com', userId: 'flickr', scheme: 'https' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.flickr.com/photos/_/abc/player/',
  'https://www.flickr.com/groups/streetphotography/pool/show/',
  'https://embedr.flickr.com/groups/streetphotography',
  'https://embedr.flickr.com/photosets/72157613575700166x',
  'https://embedr.flickr.com/photos/2341623661/extra',
  'https://embedr.flickr.com/x/photos/2341623661',
  'https://www.flickr.com/slideShow/index.gne?user_id=24006738@N07&set_id=72157627734131040/',
  'https://www.flickr.com/slideShow/index.gne?user_id=24006738@N07&group_id=797770@N21/',
  'https://www.flickr.com/apps/slideshow/show.swf?v=104087',
  'https://www.flickr.com/apps/video/stewart.swf?v=71377',
  'https://www.flickr.com/gp/klizana/817M8cnW6u',
  'https://example.com/photos/_/54200280448/player/',
  'https://www.flickr.com/photos/48340645@N05/favorites',
  'https://www.flickr.com/groups/streetphotography/pool/',
  'https://www.flickr.com/photos/199551882@N05/galleries/72157724600586866x',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.flickr.com/photos/e-governance/',
    'https://www.flickr.com/photos/e-governance/player',
  ],
  [
    'https://flickr.com/photos/_/54200280448/player/',
    'https://www.flickr.com/photos/_/54200280448/player/',
  ],
  [
    'https://www.flickr.com/photos/20899351@N00/3786844985/in/photolist-6LCz5M/player/',
    'https://www.flickr.com/photos/20899351@N00/3786844985/player/',
  ],
  [
    'https://www.flickr.com/photos/flickr/54200280448/player/c9321d3ab9/',
    'https://www.flickr.com/photos/flickr/54200280448/player/',
  ],
  [
    'https://embedr.flickr.com/photos/54396892126?secret=caa73b7c88',
    'https://embedr.flickr.com/photos/54396892126?secret=caa73b7c88',
  ],
  [
    'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player',
    'https://embedr.flickr.com/photosets/72157704164072492',
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=35408001@N04&set_id=72157639642975434&detail=yes',
    'https://embedr.flickr.com/photosets/72157639642975434',
  ],
  [
    'http://www.flickr.com/slideShow/index.gne?user_id=17367418@N03',
    'https://embedr.flickr.com/photostreams/17367418@N03',
  ],
  [
    'https://www.flickr.com/photos/romanista/51444344145',
    'https://www.flickr.com/photos/romanista/51444344145/player/',
  ],
  [
    'https://embedr.flickr.com/photos/54518210014?secret=0483ce805f&gp=817M8cnW6u&utm_source=feed',
    'https://embedr.flickr.com/photos/54518210014?secret=0483ce805f&gp=817M8cnW6u',
  ],
  ['https://www.flickr.com/groups/340946@N24/pool', 'https://embedr.flickr.com/groups/340946@N24'],
  [
    'https://www.flickr.com/photos/corinnedangas/galleries/72157632398296719',
    'https://embedr.flickr.com/galleries/corinnedangas-72157632398296719',
  ],
  [
    'https://www.flickr.com/photos/17367418@N03',
    'https://embedr.flickr.com/photostreams/17367418@N03',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.flickr.com/photos/53116286@N07/sets/72157627116531602/',
    'https://embedr.flickr.com/photosets/72157627116531602',
  ],
  [
    'https://www.flickr.com/groups/1753363@N23/pool/show/',
    'https://embedr.flickr.com/groups/1753363@N23',
  ],
  [
    'https://www.flickr.com/photos/17367418@N03/show/',
    'https://embedr.flickr.com/photostreams/17367418@N03',
  ],
  ['https://www.flickr.com/photos/flickr/show/', 'https://www.flickr.com/photos/flickr/player'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.flickr.com/photos/e-governance/player',
    'https://www.flickr.com/photos/e-governance/',
  ],
  [
    'https://www.flickr.com/photos/flickr/54200280448/player/',
    'https://www.flickr.com/photos/flickr/54200280448/',
  ],
  [
    'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player',
    'https://www.flickr.com/photos/112691023@N04/sets/72157704164072492',
  ],
  ['https://embedr.flickr.com/groups/340946@N24', 'https://www.flickr.com/groups/340946@N24/'],
  [
    'https://embedr.flickr.com/galleries/corinnedangas-72157632398296719',
    'https://www.flickr.com/photos/corinnedangas/galleries/72157632398296719',
  ],
  [
    'https://embedr.flickr.com/photostreams/17367418@N03',
    'https://www.flickr.com/photos/17367418@N03/',
  ],
]

describe('flickr', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(flickr, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(flickr, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(flickr.getPageUrl(value)).toBe(expected)
  })

  describe('an owner the caller passes', () => {
    it('should build the page of an album player under that owner', () => {
      const value = 'https://embedr.flickr.com/photosets/72157704164072492'
      const pageOptions = { values: { userId: '112691023@N04' } }
      const expected = 'https://www.flickr.com/photos/112691023@N04/sets/72157704164072492'

      expect(flickr.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should keep the owner an album URL already names', () => {
      const value = 'https://www.flickr.com/photos/112691023@N04/albums/72157704164072492/player'
      const pageOptions = { values: { userId: 'corinnedangas' } }
      const expected = 'https://www.flickr.com/photos/112691023@N04/sets/72157704164072492'

      expect(flickr.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build no page for an album player without one', () => {
      const value = 'https://embedr.flickr.com/photosets/72157704164072492'

      expect(flickr.getPageUrl(value)).toBeUndefined()
    })
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(flickr, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(flickr, [value, expected], true)
    })
  })
})
