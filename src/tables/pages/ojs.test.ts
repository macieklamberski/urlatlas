import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { ojs } from './ojs.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.com/index.php/journal/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com', base: ['index.php', 'journal'] },
  ],
  [
    'https://example.com/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/index.php/index/$$$call$$$/page/page/css?name=stylesheet',
    'component',
    { scheme: 'https', host: 'example.com', base: ['index.php', 'index'] },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'http://example.com/journal/$$$CALL$$$/page/page/css?name=bootstrapTheme-stylesheet',
    'component',
    { scheme: 'http', host: 'example.com', base: ['journal'] },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/index.php/journal/styles/main.css']

describe('ojs', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(ojs, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    const options = { isAnyHost: true }

    expect(ojs.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://example.com/index.php/journal/$$$Call$$$/page/page/css?name=stylesheet'
    const options = { isAnyHost: true }
    const page = ojs.readUrl(value, options)

    expect(page?.key).toBe('component')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({
      scheme: 'https',
      host: 'example.com',
      base: ['index.php', 'journal'],
    })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(ojs, [value, key, params], true, { isAnyHost: true })
    })
  })
})
