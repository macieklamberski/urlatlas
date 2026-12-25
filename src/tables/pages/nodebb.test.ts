import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { nodebb } from './nodebb.js'

const pageCases: Array<PageCase> = [
  [
    'https://forum.example/category/3/topic/42',
    'topic',
    { categoryId: '3', topicId: '42', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/42/some-title',
    'topic',
    { topicId: '42', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/3/general',
    'category',
    { categoryId: '3', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/1',
    'topic',
    { topicId: '1', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/topic/180abc/who-is-using-nodebb',
    'forum',
    { scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/1',
    'category',
    { categoryId: '1', scheme: 'https', host: 'forum.example' },
  ],
  [
    'https://forum.example/category/2abc/general-discussion',
    'forum',
    { scheme: 'https', host: 'forum.example' },
  ],
  ['https://forum.example/recent', 'forum', { scheme: 'https', host: 'forum.example' }],
  [
    'https://forum.example/forum/topic/42/x',
    'topic',
    { topicId: '42', scheme: 'https', host: 'forum.example', base: ['forum'] },
  ],
  ['https://forum.example/', 'forum', { scheme: 'https', host: 'forum.example' }],
]

describe('nodebb', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(nodebb, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://forum.example/Category/3/topic/42'
    const options = { isAnyHost: true }
    const page = nodebb.readUrl(value, options)

    expect(page?.key).toBe('topic')
    expect(page?.isLenientMatch).toBe(true)
  })
})
