import { describe, expect, it } from 'bun:test'
import { isString, parseUrl } from 'trousse'
import { defaultPlatforms } from '../src/index.js'
import feeds from './feeds.jsonc'

const checkList: Record<string, Record<string, unknown>> = feeds
const entries = Object.values(checkList).flatMap((kinds) => Object.entries(kinds))

const isSkip = (entry: unknown): boolean => {
  return typeof entry === 'object' && entry !== null && 'skip' in entry && isString(entry.skip)
}

const isSample = (entry: unknown): boolean => {
  const urls = Array.isArray(entry) ? entry : [entry]

  return urls.length > 0 && urls.every((url) => isString(url) && parseUrl(url) !== undefined)
}

describe('feeds check list', () => {
  it('should hold a sample or a skip for every feed of every platform table', () => {
    const listed = entries.map(([key]) => key)
    const value = defaultPlatforms
      .flatMap(({ feeds }) => feeds.rows.map((row) => `${feeds.platform}:${row.key}`))
      .filter((key) => !listed.includes(key))
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold only sample URLs and skips with a reason', () => {
    const value = entries
      .filter(([, entry]) => !isSkip(entry) && !isSample(entry))
      .map(([key]) => key)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })
})
