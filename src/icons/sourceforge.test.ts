import { describe, expect, it } from 'bun:test'
import { sourceforge } from './sourceforge.js'

describe('sourceforge', () => {
  it('should build the icon of a project', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('project', value)).toBe(expected)
  })

  it('should build the icon of the project of a files page', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('files', value)).toBe(expected)
  })
})
