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

  it('should build the image of the owner of an activity feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('activity', value)).toBe(expected)
  })

  it('should build the icon of a mirror repo from its activity feed', () => {
    const value = { project: 'tor-browser' }
    const expected = 'https://a.fsdn.com/allura/mirror/tor-browser/icon'
    const built = sourceforge.buildUrl('activity', value, {
      select: (row) => row.variant === 'mirror',
    })

    expect(built).toBe(expected)
  })

  it('should build the image of the owner of a project-feed feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('project-feed', value)).toBe(expected)
  })

  it('should build the image of the owner of a files-folder feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('files-folder', value)).toBe(expected)
  })

  it('should build the image of the owner of a news feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('news', value)).toBe(expected)
  })

  it('should build the image of the owner of a discussion feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('discussion', value)).toBe(expected)
  })

  it('should build the image of the owner of a bugs feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('bugs', value)).toBe(expected)
  })

  it('should build the image of the owner of a discussion-forum feed', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('discussion-forum', value)).toBe(expected)
  })
})
