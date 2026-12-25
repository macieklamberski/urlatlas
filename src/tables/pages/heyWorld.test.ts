import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { heyWorld } from './heyWorld.js'

const pageCases: Array<PageCase> = [
  ['https://world.hey.com/bob', 'blog', { username: 'bob' }],
  ['https://world.hey.com/alice', 'blog', { username: 'alice' }],
  ['https://world.hey.com/alice/some-post-title', 'blog', { username: 'alice' }],
]

const refusedPageValues: Array<string> = [
  'https://world.hey.com/',
  'https://example.com/',
  'https://world.hey.com',
  'https://hey.com',
  'https://example.com',
]

describe('heyWorld', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(heyWorld, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(heyWorld.readUrl(value)).toBeUndefined()
  })
})
