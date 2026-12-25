import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { acomics } from './acomics.js'

const pageCases: Array<PageCase> = [
  ['https://acomics.ru/~DaveComic', 'comic', { comic: 'DaveComic' }],
  ['https://acomics.ru/~carolcomic/819', 'comic', { comic: 'carolcomic' }],
  ['https://acomics.ru/-Alicecomic', 'user', { username: 'Alicecomic' }],
  ['https://acomics.ru/-Alicecomic/list2', 'user', { username: 'Alicecomic' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.acomics.ru/~DaveComic', 'comic', { comic: 'DaveComic' }],
  ['https://www.acomics.ru/~DaveComic/1', 'comic', { comic: 'DaveComic' }],
]

const refusedPageValues: Array<string> = [
  'https://acomics.ru/~',
  'https://acomics.ru/comics',
  'https://acomics.ru/',
  'https://example.com/~DaveComic',
  'https://example.com/',
]

describe('acomics', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(acomics, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(acomics.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(acomics, [value, key, params], true)
    })
  })
})
