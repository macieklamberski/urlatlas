import { describe, expect, it } from 'bun:test'
import { sourceforge } from './sourceforge.js'

describe('sourceforge', () => {
  it('should build the icon of a project', () => {
    const value = { project: 'sevenzip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('project', value)).toBe(expected)
  })

  it('should build the icon of a user', () => {
    const value = { user: 'boruch-baum' }
    const expected = 'https://a.fsdn.com/allura/u/boruch-baum/user_icon'

    expect(sourceforge.buildUrl('user', value)).toBe(expected)
  })

  it('should build the icon of a user named in another letter case in lowercase', () => {
    const value = { user: 'Boruch-Baum' }
    const expected = 'https://a.fsdn.com/allura/u/boruch-baum/user_icon'

    expect(sourceforge.buildUrl('user', value)).toBe(expected)
  })

  it('should build the icon of a project named in another letter case in lowercase', () => {
    const value = { project: 'SevenZip' }
    const expected = 'https://a.fsdn.com/allura/p/sevenzip/icon'

    expect(sourceforge.buildUrl('project', value)).toBe(expected)
  })

  it('should build the icon of the user of a tool page', () => {
    const value = { user: 'boruch-baum' }
    const expected = 'https://a.fsdn.com/allura/u/boruch-baum/user_icon'

    expect(sourceforge.buildUrl('user-tool', value)).toBe(expected)
  })

  it('should read the stock avatar as a placeholder', () => {
    const value = 'https://a.fsdn.com/con/images/sandiego/icons/default-avatar.png'
    const isPlaceholder = sourceforge.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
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
