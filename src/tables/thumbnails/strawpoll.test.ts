import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { strawpoll } from './strawpoll.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn.strawpoll.com/images/polls/previews/e7ZJaM1BPg3-c.png',
    'poll',
    { scheme: 'https', pollId: 'e7ZJaM1BPg3' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdn.strawpoll.com/images/polls/previews/e7ZJaM1BPg3.png',
]

describe('strawpoll', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(strawpoll, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(strawpoll.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a poll', () => {
    const values = { pollId: 'e7ZJaM1BPg3' }
    const expected = 'https://cdn.strawpoll.com/images/polls/previews/e7ZJaM1BPg3-c.png'

    expect(strawpoll.buildUrl('poll', values)).toBe(expected)
  })
})
