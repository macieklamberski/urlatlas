import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { everything2 } from './everything2.js'

type Everything2Key = Parameters<typeof everything2.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/index.pl?node=New+Writeups+Atom+Feed&type=ticker&foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/title/New+Writeups+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/?node=Cool+Archive+Atom+Feed&type=ticker&foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/index.pl?node=Cool+Archive+Atom+Feed&type=ticker&foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.com/title/Cool+Archive+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  ['https://everything2.com/node/ticker/New+Writeups+Atom+Feed', { key: 'everything2:writeups' }],
  [
    'https://everything2.com/?node=New+Writeups+Atom+Feed&type=ticker',
    { key: 'everything2:writeups' },
  ],
  ['https://everything2.com/title/New+Writeups+Atom+Feed', { key: 'everything2:writeups' }],
  [
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
    { key: 'everything2:cool-archive' },
  ],
  [
    'https://everything2.com/?node=Cool+Archive+Atom+Feed&type=ticker',
    { key: 'everything2:cool-archive' },
  ],
  ['https://everything2.com/title/Cool+Archive+Atom+Feed', { key: 'everything2:cool-archive' }],
  ['https://m.everything2.com/node/ticker/New+Writeups+Atom+Feed', { key: 'everything2:writeups' }],
  [
    'https://m.everything2.com/node/ticker/Cool+Archive+Atom+Feed',
    { key: 'everything2:cool-archive' },
  ],
  [
    'https://m.everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
  [
    'https://everything2.org/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    { key: 'everything2:user-writeups' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee&node=New%20Writeups%20Atom%20Feed&type=ticker',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/?foruser=etouffee&node=New%20Writeups%20Atom%20Feed&type=ticker',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/index.pl?foruser=etouffee&node=New+Writeups+Atom+Feed&type=ticker',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/?node=New%20Writeups%20Atom%20Feed&type=ticker',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed',
  ],
  [
    'https://everything2.com/title/New+Writeups+Atom+Feed',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed',
  ],
  [
    'https://everything2.com/?node=Cool%20Archive%20Atom%20Feed&type=ticker',
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
  ],
  [
    'https://everything2.com/title/Cool+Archive+Atom+Feed',
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
  ],
  [
    'https://m.everything2.com/node/ticker/New+Writeups+Atom+Feed',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed',
  ],
  [
    'https://m.everything2.com/node/ticker/Cool+Archive+Atom+Feed',
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
  ],
  [
    'https://everything2.com/title/New+Writeups+Atom+Feed?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://m.everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.org/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://everything2.com/?foruser=etouffee&node=new%20writeups%20atom%20feed&type=ticker',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed/?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=ETOUFFEE',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'https://www.everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
]

const feedBuildCases: Array<[Everything2Key, UrlValues, string]> = [
  [
    'user-writeups',
    { user: 'etouffee' },
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=etouffee',
  ],
  [
    'user-writeups',
    { user: '40 Watt' },
    'https://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser=40%20watt',
  ],
  ['writeups', {}, 'https://everything2.com/node/ticker/New+Writeups+Atom+Feed'],
  ['cool-archive', {}, 'https://everything2.com/node/ticker/Cool+Archive+Atom+Feed'],
]

describe('everything2', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(everything2, [value, expected], false)
    })

    it('should return undefined for the page of a user', () => {
      const value = 'https://everything2.com/user/etouffee'

      expect(everything2.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(everything2, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(everything2, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(everything2.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
