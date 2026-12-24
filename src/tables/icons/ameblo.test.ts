import { describe, expect, it } from 'bun:test'
import { ameblo } from './ameblo.js'

describe('ameblo', () => {
  it('should read the image of a blog without a profile image as a placeholder', () => {
    const value = 'https://stat.profile.ameba.jp/profile_images/common/noimage_default.gif?cpd=200'
    const isPlaceholder = ameblo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should write a profile image as its square crop', () => {
    const value =
      'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg'
    const expected =
      'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=200'

    expect(ameblo.getMainUrl(value)).toBe(expected)
  })

  it('should write a crop of another size as the square crop', () => {
    const value =
      'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=100'
    const expected =
      'https://stat.profile.ameba.jp/profile_images/20191219/16/6e/Nh/j/o44805236p_1576738801201_mk6hy.jpg?cpd=200'

    expect(ameblo.getMainUrl(value)).toBe(expected)
  })

  it('should read the current image of a blog without a profile image as a placeholder', () => {
    const value = 'https://stat.profile.ameba.jp/profile_images/common/noimage_m.gif'
    const isPlaceholder = ameblo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should read the 40 pixel image of a blog without a profile image as a placeholder', () => {
    const value = 'https://stat.profile.ameba.jp/profile_images/common/noimage_m_40.gif'
    const isPlaceholder = ameblo.readUrl(value)?.row.isPlaceholder

    expect(isPlaceholder).toBe(true)
  })

  it('should return undefined for a profile header image', () => {
    const value =
      'https://stat.profile.ameba.jp/profile_images/20261219/14/1b/be/j/o11520864h_1797659444897_icwjw.jpg?cpc=1120'

    expect(ameblo.readUrl(value)).toBeUndefined()
  })
})
