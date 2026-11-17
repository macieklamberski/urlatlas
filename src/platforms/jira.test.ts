import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { jira } from './jira.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://sakaiproject.atlassian.net/si/jira.issueviews:issue-xml/SAK-36656/SAK-36656.xml',
    { key: 'jira:issue', format: 'rss' },
  ],
  ['https://ecosystem.atlassian.net/activity', { key: 'jira:site' }],
]

describe('jira', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(jira.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
