import { describe, expect, it } from 'bun:test'
import { sourceforge } from './sourceforge.js'

describe('sourceforge', () => {
  it('should build the icon of a project', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.getFaviconUrl('icon', { values: value })).toBe(expected)
  })
})
