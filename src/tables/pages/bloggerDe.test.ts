import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bloggerDe } from './bloggerDe.js'

const pageCases: Array<PageCase> = [
  ['https://alice.blogger.de/', 'blog', { blog: 'alice', domain: 'blogger.de', scheme: 'https' }],
  ['https://Alice.blogger.de/', 'blog', { blog: 'alice', domain: 'blogger.de', scheme: 'https' }],
  [
    'https://alice.blogger.de/stories/2918480/',
    'blog',
    { blog: 'alice', domain: 'blogger.de', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Ex Libris',
    'topic',
    { blog: 'alice', domain: 'blogger.de', topic: 'Ex Libris', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Best+of+2006/',
    'topic',
    { blog: 'alice', domain: 'blogger.de', topic: 'Best of 2006', scheme: 'https' },
  ],
  [
    'https://alice.blogger.de/topics/Best+of+2006/page/2',
    'topic',
    { blog: 'alice', domain: 'blogger.de', topic: 'Best of 2006', scheme: 'https' },
  ],
  [
    'http://alice.blogger.de/stories/2918480/',
    'blog',
    { blog: 'alice', domain: 'blogger.de', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.blogger.de/',
  'https://blogger.de/',
  'https://www.blogger.de/members/login',
  'https://example.com/rss',
  'https://example.com/',
]

describe('bloggerDe', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bloggerDe, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bloggerDe.readUrl(value)).toBeUndefined()
  })
})
