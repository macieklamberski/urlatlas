import { describe, expect, it } from 'bun:test'
import { internetArchive } from './internetArchive.js'

describe('internetArchive', () => {
  it('should build the picture of an account', () => {
    const value = { user: 'jason_scott' }
    const expected = 'https://archive.org/services/img/@jason_scott'

    expect(internetArchive.buildUrl('account', value)).toBe(expected)
  })

  it('should build the picture of a collection', () => {
    const value = { collection: 'prelinger' }
    const expected = 'https://archive.org/services/img/prelinger'

    expect(internetArchive.buildUrl('collection', value)).toBe(expected)
  })

  it('should read the default account picture as a placeholder', () => {
    const value = 'https://archive.org/images/person2x.png'
    const isPlaceholder = internetArchive.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the unknown account picture as a placeholder', () => {
    const value = 'https://archive.org/images/person2.png'
    const isPlaceholder = internetArchive.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the not found picture as a placeholder', () => {
    const value = 'https://archive.org/images/notfound.png'
    const isPlaceholder = internetArchive.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the image of the owner of a bookmarks feed', () => {
    const value = { user: 'jason_scott' }
    const expected = 'https://archive.org/services/img/@jason_scott'

    expect(internetArchive.buildUrl('bookmarks', value)).toBe(expected)
  })

  it('should build the image of an account named in another letter case', () => {
    const value = { user: 'Jason_Scott' }
    const expected = 'https://archive.org/services/img/@jason_scott'

    expect(internetArchive.buildUrl('account', value)).toBe(expected)
  })

  it('should write the main URL of an account named in another letter case in lowercase', () => {
    const value = 'https://archive.org/services/img/@Jason_Scott'
    const expected = 'https://archive.org/services/img/@jason_scott'

    expect(internetArchive.getMainUrl(value)).toBe(expected)
  })

  it('should build the image of the collection of a forum feed', () => {
    const value = { forum: 'prelinger' }
    const expected = 'https://archive.org/services/img/prelinger'

    expect(internetArchive.buildUrl('forum', value)).toBe(expected)
  })
})
