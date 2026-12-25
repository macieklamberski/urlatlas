import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { gnuboard } from './gnuboard.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/bbs/board.php?bo_table=notice',
    'board',
    { board: 'notice', scheme: 'https', host: 'example.com' },
  ],
  [
    'http://example.org/g4/bbs/board.php?bo_table=column&wr_id=465',
    'board',
    { board: 'column', postId: '465', scheme: 'http', host: 'example.org', base: ['g4'] },
  ],
  ['https://example.com/bbs/board.php', 'boardScript', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/535', 'page', { scheme: 'https', host: 'example.com' }],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'http://example.org/G4/BBS/Board.php?bo_table=column',
    'board',
    { board: 'column', scheme: 'http', host: 'example.org', base: ['G4'] },
  ],
]

describe('gnuboard', () => {
  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(gnuboard, [value, key, params], false, { isAnyHost: true })
  })

  it('should read a short URL under the install root given', () => {
    const value = 'https://example.com/g5/reviews/111'
    const options = { base: ['g5'] }
    const expected = {
      scheme: 'https',
      host: 'example.com',
      base: ['g5'],
    }

    const page = gnuboard.readUrl(value, options)

    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a page outside the install root given', () => {
    const value = 'https://example.com/g6/reviews/111'
    const options = { base: ['g5'] }

    expect(gnuboard.readUrl(value, options)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/Bbs/board.php?bo_table=notice'
    const options = { isAnyHost: true }
    const page = gnuboard.readUrl(value, options)

    expect(page?.key).toBe('board')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(gnuboard, [value, key, params], true, { isAnyHost: true })
      },
    )
  })
})
