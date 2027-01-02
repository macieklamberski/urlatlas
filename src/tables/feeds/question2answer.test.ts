import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { question2answer } from './question2answer.js'

type Question2answerKey = Parameters<typeof question2answer.getFeedUrl>[0]

const feedKeyCases: Array<[string, Question2answerKey]> = [
  ['https://example.com/answers/feed/qa.rss', 'qa'],
  ['https://example.com/answers/feed/questions.rss', 'questions'],
  ['https://example.com/answers/feed/answers.rss', 'answers'],
  ['https://example.com/answers/feed/comments.rss', 'comments'],
  ['https://example.com/answers/feed/unanswered.rss', 'unanswered'],
  ['https://example.com/answers/feed/activity.rss', 'activity'],
  ['https://example.com/answers/feed/hot.rss', 'hot'],
  ['https://example.com/answers/feed/tag/tomatoes.rss', 'tag'],
  ['https://example.com/feed/qa/gardening/tomatoes.rss', 'qa'],
  ['https://example.com/feed/questions/gardening/tomatoes.rss', 'questions'],
  ['https://example.com/feed/unanswered/gardening/tomatoes.rss', 'unanswered'],
  ['https://example.com/feed/activity/gardening/tomatoes.rss', 'activity'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/answers/index.php/feed/qa.rss', 'https://example.com/answers/feed/qa.rss'],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=qa.rss',
    'https://example.com/answers/feed/qa.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/questions.rss',
    'https://example.com/answers/feed/questions.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=questions.rss',
    'https://example.com/answers/feed/questions.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/answers.rss',
    'https://example.com/answers/feed/answers.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=answers.rss',
    'https://example.com/answers/feed/answers.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/comments.rss',
    'https://example.com/answers/feed/comments.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=comments.rss',
    'https://example.com/answers/feed/comments.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/unanswered.rss',
    'https://example.com/answers/feed/unanswered.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=unanswered.rss',
    'https://example.com/answers/feed/unanswered.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/activity.rss',
    'https://example.com/answers/feed/activity.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=activity.rss',
    'https://example.com/answers/feed/activity.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/hot.rss',
    'https://example.com/answers/feed/hot.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=hot.rss',
    'https://example.com/answers/feed/hot.rss',
  ],
  [
    'https://example.com/answers/index.php/feed/tag/tomatoes.rss',
    'https://example.com/answers/feed/tag/tomatoes.rss',
  ],
  [
    'https://example.com/answers/index.php?qa=feed&qa_1=tag&qa_2=tomatoes.rss',
    'https://example.com/answers/feed/tag/tomatoes.rss',
  ],
  [
    'https://example.com/index.php/feed/qa/gardening/tomatoes.rss',
    'https://example.com/feed/qa/gardening/tomatoes.rss',
  ],
  [
    'https://example.com/index.php/feed/questions/gardening/tomatoes.rss',
    'https://example.com/feed/questions/gardening/tomatoes.rss',
  ],
  [
    'https://example.com/index.php/feed/unanswered/gardening/tomatoes.rss',
    'https://example.com/feed/unanswered/gardening/tomatoes.rss',
  ],
  [
    'https://example.com/index.php/feed/activity/gardening/tomatoes.rss',
    'https://example.com/feed/activity/gardening/tomatoes.rss',
  ],
]

const feedBuildCases: Array<[Question2answerKey, UrlValues, string]> = [
  [
    'qa',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/qa.rss',
  ],
  [
    'questions',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/questions.rss',
  ],
  [
    'answers',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/answers.rss',
  ],
  [
    'comments',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/comments.rss',
  ],
  [
    'unanswered',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/unanswered.rss',
  ],
  [
    'activity',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/activity.rss',
  ],
  [
    'hot',
    { scheme: 'https', host: 'example.com', base: ['answers'] },
    'https://example.com/answers/feed/hot.rss',
  ],
  [
    'tag',
    { scheme: 'https', host: 'example.com', base: ['answers'], tag: 'tomatoes' },
    'https://example.com/answers/feed/tag/tomatoes.rss',
  ],
  [
    'qa',
    { scheme: 'https', host: 'example.com', category: ['gardening', 'tomatoes'] },
    'https://example.com/feed/qa/gardening/tomatoes.rss',
  ],
  [
    'questions',
    { scheme: 'https', host: 'example.com', category: ['gardening', 'tomatoes'] },
    'https://example.com/feed/questions/gardening/tomatoes.rss',
  ],
  [
    'unanswered',
    { scheme: 'https', host: 'example.com', category: ['gardening', 'tomatoes'] },
    'https://example.com/feed/unanswered/gardening/tomatoes.rss',
  ],
  [
    'activity',
    { scheme: 'https', host: 'example.com', category: ['gardening', 'tomatoes'] },
    'https://example.com/feed/activity/gardening/tomatoes.rss',
  ],
]

describe('question2answer', () => {
  describe('getFeedHint', () => {
    it.each(feedKeyCases)('should return undefined for %s, which names no platform', (value) => {
      expect(question2answer.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed on any host', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = question2answer.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s on any host', (value, expected) => {
      const options = { isAnyHost: true }

      expect(question2answer.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(question2answer.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
