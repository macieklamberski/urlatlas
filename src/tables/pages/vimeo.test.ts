import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { vimeo } from './vimeo.js'

const pageCases: Array<PageCase> = [
  [
    'https://vimeo.com/channels/staffpicks',
    'channel',
    { scheme: 'https', host: 'vimeo.com', channel: 'staffpicks' },
  ],
  [
    'https://vimeo.com/groups/animation',
    'group',
    { scheme: 'https', host: 'vimeo.com', group: 'animation' },
  ],
  [
    'https://vimeo.com/album/12345',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: '12345' },
  ],
  [
    'https://vimeo.com/album/not-a-number',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: 'not-a-number' },
  ],
  [
    'https://vimeo.com/showcase/not-a-number',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: 'not-a-number' },
  ],
  [
    'http://www.vimeo.com/alice/videos',
    'user',
    { scheme: 'http', host: 'www.vimeo.com', username: 'alice' },
  ],
  [
    'https://vimeo.com/channels',
    'user',
    { scheme: 'https', host: 'vimeo.com', username: 'channels' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://vimeo.com/Channels/staffpicks/videos',
    'channel',
    { scheme: 'https', host: 'vimeo.com', channel: 'staffpicks' },
  ],
  [
    'https://vimeo.com/Showcase/12345/video/678',
    'album',
    { scheme: 'https', host: 'vimeo.com', albumId: '12345' },
  ],
  [
    'https://vimeo.com/alice/Likes',
    'likes',
    { host: 'vimeo.com', username: 'alice', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://vimeo.com/123456789',
  'https://vimeo.com/123456789/likes',
  'https://vimeo.com',
  'https://example.com/alice',
]

describe('vimeo', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(vimeo, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(vimeo.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://vimeo.com/Channels/staffpicks'
    const page = vimeo.readUrl(value)

    expect(page?.key).toBe('channel')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(vimeo, [value, key, params], true)
    })
  })
})
