import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { publii } from './publii.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/blog/media/posts/12/cover.jpg',
    'media',
    { postId: '12', scheme: 'https', host: 'example.com', base: ['blog'] },
  ],
  ['https://example.com/media/website/logo.png', 'media', { scheme: 'https', host: 'example.com' }],
  [
    'https://www.example.com/blog/media/website/logo.png',
    'media',
    { scheme: 'https', host: 'www.example.com', base: ['blog'] },
  ],
  ['https://example.com/media/posts/cover.jpg', 'site', { scheme: 'https', host: 'example.com' }],
]

describe('publii', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(publii, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a capitalized route word', () => {
    const value = 'https://example.com/blog/Media/posts/12/cover.jpg'
    const options = { isAnyHost: true }
    const page = publii.readUrl(value, options)

    expect(page?.key).toBe('media')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({
      postId: '12',
      scheme: 'https',
      host: 'example.com',
      base: ['blog'],
    })
  })
})
