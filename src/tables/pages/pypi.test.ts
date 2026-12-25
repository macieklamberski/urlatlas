import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { pypi } from './pypi.js'

const pageCases: Array<PageCase> = [
  ['https://pypi.org/project/example-package/', 'project', { project: 'example-package' }],
  ['https://pypi.org/', 'home', {}],
  ['https://pypi.org/help/', 'home', {}],
  ['https://pypi.org/project/example-package/1.0.0/', 'project', { project: 'example-package' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.pypi.org/Project/Example_Package.Core',
    'project',
    { project: 'Example_Package.Core' },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/project/example-package/']

describe('pypi', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(pypi, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(pypi.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.pypi.org/PRoject/Example_Package.Core'
    const page = pypi.readUrl(value)

    expect(page?.key).toBe('project')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(pypi, [value, key, params], true)
    })
  })
})
