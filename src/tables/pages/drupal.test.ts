import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { drupal } from './drupal.js'

const pageCases: Array<PageCase> = [
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/site/node/1', 'site', { scheme: 'https', host: 'example.com' }],
  ['http://example.com:8080/node/1', 'site', { scheme: 'http', host: 'example.com:8080' }],
]

describe('drupal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(drupal, [value, key, params], false, { isAnyHost: true })
  })
})
