import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { metroPublisher } from './metroPublisher.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/topics/books/',
    'topic',
    { topic: 'books', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/topics/books',
    'topic',
    { topic: 'books', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/topics/books/index.rss',
    'topic',
    { topic: 'books', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profiles/cuisine-scene',
    'profile',
    { profile: 'cuisine-scene', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/profiles/cuisine-scene/index.rss',
    'profile',
    { profile: 'cuisine-scene', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/api/rss/content.rss', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/api/rss/all.rss', 'site', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/news/features/holiday-lights/',
    'site',
    {
      section: ['news', 'features'],
      article: 'holiday-lights',
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/news',
    'section',
    { section: ['news'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/arts-entertainment/books',
    'section',
    { section: ['arts-entertainment', 'books'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/arts-entertainment/books/index.rss',
    'section',
    { section: ['arts-entertainment', 'books'], scheme: 'https', host: 'example.com' },
  ],
]

describe('metroPublisher', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(metroPublisher, [value, key, params], false, { isAnyHost: true })
  })

  it('should return undefined for the comments feed of an article', () => {
    const value =
      'https://example.com/api/content/55b0a5bc-1c2d-11ef-a3f6-97d79f4a6e13/comments.rss'
    const options = { isAnyHost: true }

    expect(metroPublisher.readUrl(value, options)).toBeUndefined()
  })

  it('should return undefined for a section with a slash at the end', () => {
    const value = 'https://example.com/news/'
    const options = { isAnyHost: true }

    expect(metroPublisher.readUrl(value, options)).toBeUndefined()
  })
})
