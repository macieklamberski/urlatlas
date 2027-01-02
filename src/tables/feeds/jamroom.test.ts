import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import { jamroom } from './jamroom.js'

type JamroomKey = Parameters<typeof jamroom.getFeedUrl>[0]

const feedBuildCases: Array<[JamroomKey, UrlValues, string]> = [
  [
    'profile-blog',
    { host: 'www.example.com', profile: 'ultrajam' },
    'https://www.example.com/feed/blog/ultrajam',
  ],
  ['blog', { host: 'www.example.com' }, 'https://www.example.com/feed/blog'],
  [
    'profile-timeline',
    { host: 'www.example.com', profile: 'ultrajam' },
    'https://www.example.com/feed/timeline/ultrajam',
  ],
  ['timeline', { host: 'www.example.com' }, 'https://www.example.com/feed/timeline'],
  [
    'profile-forum',
    { host: 'www.example.com', profile: 'ultrajam' },
    'https://www.example.com/feed/forum/ultrajam',
  ],
  ['forum', { host: 'www.example.com' }, 'https://www.example.com/feed/forum'],
]

describe('jamroom', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed on any domain', () => {
      const value = 'https://www.example.com/feed/blog/ultrajam'

      expect(jamroom.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(jamroom.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
