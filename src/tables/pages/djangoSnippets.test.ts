import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { djangoSnippets } from './djangoSnippets.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://djangosnippets.org/feeds/author/jezdez.xml',
    'https://djangosnippets.org/users/jezdez/',
  ],
  ['https://djangosnippets.org/snippets/', 'https://djangosnippets.org/'],
]

const pageCases: Array<PageCase> = [
  ['https://djangosnippets.org/users/jezdez/', 'author', { author: 'jezdez', scheme: 'https' }],
  [
    'https://djangosnippets.org/feeds/author/jezdez.xml',
    'author',
    { author: 'jezdez', scheme: 'https' },
  ],
  [
    'https://djangosnippets.org/feeds/author/jezdez',
    'author',
    { author: 'jezdez', scheme: 'https' },
  ],
  ['https://djangosnippets.org/tags/login/', 'tag', { tag: 'login', scheme: 'https' }],
  ['https://djangosnippets.org/feeds/tag/login.xml', 'tag', { tag: 'login', scheme: 'https' }],
  ['https://djangosnippets.org/feeds/tag/login', 'tag', { tag: 'login', scheme: 'https' }],
  [
    'https://djangosnippets.org/languages/python/',
    'language',
    { language: 'python', scheme: 'https' },
  ],
  [
    'https://djangosnippets.org/feeds/language/python.xml',
    'language',
    { language: 'python', scheme: 'https' },
  ],
  [
    'https://djangosnippets.org/feeds/language/python',
    'language',
    { language: 'python', scheme: 'https' },
  ],
  ['https://djangosnippets.org/', 'home', { scheme: 'https' }],
  ['https://djangosnippets.org/snippets/', 'home', { scheme: 'https' }],
  ['https://djangosnippets.org/feeds/latest.xml', 'home', { scheme: 'https' }],
  ['https://djangosnippets.org/feeds/latest', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://djangosnippets.org/users/jezdez', 'author', { author: 'jezdez', scheme: 'https' }],
  ['https://djangosnippets.org/Users/jezdez/', 'author', { author: 'jezdez', scheme: 'https' }],
  ['https://www.djangosnippets.org/users/jezdez/', 'author', { author: 'jezdez', scheme: 'https' }],
]

describe('django-snippets', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(djangoSnippets, [value, key, params], false)
  })

  it('should return undefined for a snippet', () => {
    const value = 'https://djangosnippets.org/snippets/2805/'

    expect(djangoSnippets.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for the list of tags', () => {
    const value = 'https://djangosnippets.org/tags/'

    expect(djangoSnippets.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(djangoSnippets, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(djangoSnippets.getMainUrl(value)).toBe(expected)
  })
})
