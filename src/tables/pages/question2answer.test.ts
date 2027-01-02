import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { question2answer } from './question2answer.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/answers/qa-content/qa-global.js?1.8.6',
    'asset',
    { file: 'qa-global.js', scheme: 'https', host: 'example.com', base: ['answers'] },
  ],
  ['https://example.com/questions', 'questions', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/questions.rss', 'questions', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/questions/gardening/tomatoes',
    'questions',
    { category: ['gardening', 'tomatoes'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/questions/gardening.rss',
    'questions',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/qa/gardening.rss',
    'questions',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/unanswered', 'unanswered', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/feed/unanswered.rss',
    'unanswered',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/unanswered/gardening',
    'unanswered',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/unanswered/gardening.rss',
    'unanswered',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/activity', 'activity', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/activity.rss', 'activity', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/activity/gardening',
    'activity',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/activity/gardening.rss',
    'activity',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/categories/gardening',
    'questions',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/hot', 'hot', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/feed/hot.rss', 'hot', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/tag/tomatoes',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/feed/tag/tomatoes.rss',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/1234/when-to-sow-tomatoes',
    'home',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=questions',
    'questions',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=feed&qa_1=questions.rss',
    'questions',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=unanswered',
    'unanswered',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=feed&qa_1=unanswered.rss',
    'unanswered',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=activity',
    'activity',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=feed&qa_1=activity.rss',
    'activity',
    { scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/index.php?qa=hot', 'hot', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php?qa=feed&qa_1=hot.rss',
    'hot',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=tag&qa_1=tomatoes',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php?qa=feed&qa_1=tag&qa_2=tomatoes.rss',
    'tag',
    { tag: 'tomatoes', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://example.com/questions/', 'questions', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/questions/gardening/',
    'questions',
    { category: ['gardening'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/unanswered/', 'unanswered', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/activity/', 'activity', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/Questions', 'questions', { scheme: 'https', host: 'example.com' }],
]

describe('question2answer', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(question2answer, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(question2answer, [value, key, params], true, { isAnyHost: true })
    })
  })
})
