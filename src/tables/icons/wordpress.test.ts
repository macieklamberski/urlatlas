import { describe, expect, it } from 'bun:test'
import { wordpress } from './wordpress.js'

describe('wordpress', () => {
  it('should build the users URL of an author on a site', () => {
    const value = { author: 'adamsilver' }
    const expected = 'https://wptavern.com/wp-json/wp/v2/users?slug=adamsilver'
    const site = wordpress.forSite('https://wptavern.com/author/adamsilver/')

    expect(site?.buildUrl('author', value)).toBe(expected)
  })

  it('should build the users URL of an author on a site in a folder', () => {
    const value = {
      author: 'matt',
      base: ['news'],
    }
    const expected = 'https://wordpress.org/news/wp-json/wp/v2/users?slug=matt'
    const site = wordpress.forSite('https://wordpress.org/news/author/matt/')

    expect(site?.buildUrl('author', value)).toBe(expected)
  })

  it('should give the avatar pointer of an author', () => {
    const value = { author: 'adamsilver' }
    const expected = ['/0/avatar_urls/96']
    const entry = wordpress
      .forSite('https://wptavern.com/author/adamsilver/')
      ?.getIconEntry('author', value)

    expect(entry?.pointers).toEqual(expected)
  })
})
