import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { podbean } from './podbean.js'

const pageCases: Array<PageCase> = [
  ['https://example.podbean.com/', 'podcast', { show: 'example' }],
  ['https://alice.podbean.com', 'podcast', { show: 'alice' }],
  ['http://alice.podbean.com/e/some-episode', 'podcast', { show: 'alice' }],
  ['https://feed.podbean.com/myshow/feed.xml', 'feedHost', {}],
  ['https://feed.podbean.com', 'feedHost', {}],
  ['https://feedsrc.podbean.com/smiles8796/feed.xml', 'feedHost', {}],
]

const refusedPageValues: Array<string> = [
  'https://www.example.podbean.com/',
  'https://podbean.com/',
  'https://www.podbean.com/',
  'https://blog.example.podbean.com/',
  'https://example.com/',
]

describe('podbean', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(podbean, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(podbean.readUrl(value)).toBeUndefined()
  })
})
