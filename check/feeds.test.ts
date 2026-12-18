import { describe, expect, it } from 'bun:test'
import { isString, parseUrl } from 'trousse'
import { defaultPlatforms } from '../src/exports/index.js'
import feeds from './feeds.jsonc'
import { deprecationsKey } from './utils.js'

const {
  [deprecationsKey]: deprecations,
  ...checkList
}: Record<string, Record<string, unknown>> = feeds
const entries = Object.values(checkList).flatMap((kinds) => Object.entries(kinds))

// A kind with no public sample holds `false`, with its reason in a comment beside it.
const isSkip = (entry: unknown): boolean => {
  return entry === false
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

  it('should hold only sample URLs and skips', () => {
    const value = entries
      .filter(([, entry]) => !isSkip(entry) && !isSample(entry))
      .map(([key]) => key)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should name only platform blocks of the list as deprecated', () => {
    const value = Object.keys(deprecations ?? {}).filter(
      (platform) => !Object.hasOwn(checkList, platform),
    )
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })
})
