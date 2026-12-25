import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { docusaurus } from './docusaurus.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/docs/intro', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/rss.xml', 'site', { scheme: 'https', host: 'example.com' }],
]

describe('docusaurus', () => {
  it.each(pageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(docusaurus, [value, key, params], false, { isAnyHost: true })
  })
})
