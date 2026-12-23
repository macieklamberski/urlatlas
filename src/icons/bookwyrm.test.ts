import { describe, expect, it } from 'bun:test'
import { bookwyrm } from './bookwyrm.js'

describe('bookwyrm', () => {
  it('should build the actor URL of a user on its instance', () => {
    const value = { username: 'mouse' }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.buildUrl('profile', value)).toBe(expected)
  })

  it('should read the default avatar on any instance as a placeholder', () => {
    const value = 'https://bookwyrm.social/static/images/default_avi.jpg'
    const isPlaceholder = bookwyrm.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the hashed default avatar on any instance as a placeholder', () => {
    const value = 'https://bookwyrm.de/static/images/default_avi.04133735eaa7.jpg'
    const isPlaceholder = bookwyrm.readUrl(value, { isAnyHost: true })?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should build the profile API URL of the owner of a shelf', () => {
    const value = {
      username: 'mouse',
      shelf: 'to-read',
    }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse/books/to-read')

    expect(site?.buildUrl('shelf', value)).toBe(expected)
  })

  it('should build the image of the owner of an activity feed', () => {
    const value = { username: 'mouse' }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.buildUrl('activity', value)).toBe(expected)
  })

  it('should build the image of the owner of a reviews feed', () => {
    const value = { username: 'mouse' }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.buildUrl('reviews', value)).toBe(expected)
  })

  it('should build the image of the owner of a quotes feed', () => {
    const value = { username: 'mouse' }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.buildUrl('quotes', value)).toBe(expected)
  })

  it('should build the image of the owner of a comments feed', () => {
    const value = { username: 'mouse' }
    const expected = 'https://bookwyrm.social/user/mouse.json'
    const site = bookwyrm.forSite('https://bookwyrm.social/user/mouse')

    expect(site?.buildUrl('comments', value)).toBe(expected)
  })
})
