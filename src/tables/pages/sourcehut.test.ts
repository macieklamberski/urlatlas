import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { sourcehut } from './sourcehut.js'

const pageCases: Array<PageCase> = [
  ['https://git.sr.ht/~example/project', 'repo', { owner: 'example', repo: 'project' }],
  ['https://git.sr.ht/~example/project/log/main', 'repo', { owner: 'example', repo: 'project' }],
  ['https://git.sr.ht/~example', 'user', { owner: 'example' }],
  ['https://sr.ht/~example/project/', 'project', { owner: 'example', project: 'project' }],
  ['http://git.sr.ht/~example/project', 'repo', { owner: 'example', repo: 'project' }],
  ['https://git.sr.ht/~example/project/log/rss.xml', 'repo', { owner: 'example', repo: 'project' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://sr.ht/~example/', 'user', { owner: 'example' }],
  ['https://todo.sr.ht/~example/', 'user', { owner: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://todo.sr.ht/~example/project',
  'https://git.sr.ht/example/project',
  'https://sr.ht/~/',
  'https://sr.ht/',
  'https://lists.sr.ht/~example',
  'https://example.com/~example',
]

describe('sourcehut', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(sourcehut, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sourcehut.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(sourcehut, [value, key, params], true)
    })
  })
})
