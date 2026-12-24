import { describe, expect, it } from 'bun:test'
import { flickr } from './flickr.js'

describe('flickr', () => {
  it('should read a buddyicon as an icon', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'
    const expected = 'profile'
    const key = flickr.readUrl(value)?.key

    expect(key).toBe(expected)
  })

  it('should keep a 300 pixel buddyicon as its main URL', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(value)
  })

  it('should write a 48 pixel buddyicon as the 300 pixel one', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07.jpg'
    const expected = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should write a 150 pixel buddyicon as the 300 pixel one', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_l.jpg'
    const expected = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should write a buddyicon on a farm host on live.staticflickr.com', () => {
    const value = 'https://farm6.staticflickr.com/5333/buddyicons/12345678@N07_m.jpg'
    const expected = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should write a buddyicon under a farm number on live.staticflickr.com', () => {
    const value = 'https://c2.staticflickr.com/3/2852/buddyicons/35067687@N04_r.jpg'
    const expected = 'https://live.staticflickr.com/2852/buddyicons/35067687@N04_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should write a 48 pixel buddyicon under a farm number as the 300 pixel one', () => {
    const value = 'https://farm3.staticflickr.com/3/2852/buddyicons/35067687@N04.jpg'
    const expected = 'https://live.staticflickr.com/2852/buddyicons/35067687@N04_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should drop the cache query a page puts on a buddyicon', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_s.jpg?1369138687'
    const expected = 'https://live.staticflickr.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should return undefined for a path alias in place of the NSID', () => {
    const value = 'https://live.staticflickr.com/5333/buddyicons/alice_r.jpg'

    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a buddyicon on another host', () => {
    const value = 'https://example.com/5333/buddyicons/12345678@N07_r.jpg'

    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it('should read the stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/buddyicon.gif'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read a numbered stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/bbuddyicon07.png'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read a 300 pixel stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/buddyicon00_r.png'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read a sized numbered stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/bbuddyicon07_m.png'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the stock buddyicon on www.flickr.com as a placeholder', () => {
    const value = 'https://www.flickr.com/images/buddyicon.gif'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the stock buddyicon under /g/images/ as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/g/images/buddyicon.gif'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the redirect target of a member without a buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/g/imagesbuddyicon.gif'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the JPEG stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/buddyicon.jpg'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read an unsized stock buddyicon as a placeholder', () => {
    const value = 'https://combo.staticflickr.com/pw/images/buddyicon00.png'
    const isPlaceholder = flickr.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should return undefined for a stock buddyicon of an unknown size', () => {
    const value = 'https://combo.staticflickr.com/pw/images/buddyicon00_x.png'

    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for another image on the stock host', () => {
    const value = 'https://combo.staticflickr.com/pw/images/favicons/favicon-228.png'

    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it('should build the buddyicon of a member from the NSID of a page', () => {
    const value = { userId: '24662369@N07' }
    const expected = 'https://www.flickr.com/buddyicons/24662369@N07.jpg'

    expect(flickr.buildUrl('photostream', value)).toBe(expected)
  })

  it('should build the buddyicon of a profile from its NSID', () => {
    const value = { userId: '24662369@N07' }
    const expected = 'https://www.flickr.com/buddyicons/24662369@N07.jpg'

    expect(flickr.buildUrl('profile', value)).toBe(expected)
  })

  it('should build the buddyicon of a group from its NSID', () => {
    const value = { id: '42097308@N00' }
    const expected = 'https://www.flickr.com/buddyicons/42097308@N00.jpg'

    expect(flickr.buildUrl('group-pool', value)).toBe(expected)
  })

  it('should build no buddyicon from a path alias', () => {
    const value = { userId: 'nasahqphoto' }

    expect(flickr.buildUrl('photostream', value)).toBeUndefined()
  })

  it('should read a redirected buddyicon with its fragment as an icon', () => {
    const value =
      'https://farm6.staticflickr.com/5333/buddyicons/24662369@N07.jpg?1369138687#24662369@N07'
    const expected = 'https://live.staticflickr.com/5333/buddyicons/24662369@N07_r.jpg'

    expect(flickr.getMainUrl(value)).toBe(expected)
  })

  it('should build the image of the owner of a faves feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('faves', value)).toBe(expected)
  })

  it('should build the image of the owner of a photos-tag feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('photos-tag', value)).toBe(expected)
  })

  it('should build the image of the owner of a photos feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('photos', value)).toBe(expected)
  })

  it('should build the image of the owner of a contacts feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('contacts', value)).toBe(expected)
  })

  it('should build the image of the owner of a group-photos-tag feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('group-photos-tag', value)).toBe(expected)
  })

  it('should build the image of the owner of a group-photos feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('group-photos', value)).toBe(expected)
  })

  it('should build the image of the owner of a photos-tag-geo feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('photos-tag-geo', value)).toBe(expected)
  })

  it('should build the image of the owner of a photos-geo feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('photos-geo', value)).toBe(expected)
  })

  it('should build the image of the owner of a group-tag-geo feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('group-tag-geo', value)).toBe(expected)
  })

  it('should build the image of the owner of a group-geo feed', () => {
    const value = { id: '35034348999@N01' }
    const expected = 'https://www.flickr.com/buddyicons/35034348999@N01.jpg'

    expect(flickr.buildUrl('group-geo', value)).toBe(expected)
  })
})
