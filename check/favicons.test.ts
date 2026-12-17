import { describe, expect, it } from 'bun:test'
import { isString, parseUrl } from 'trousse'
import * as faviconTables from '../src/exports/favicons.js'
import type { AnyFaviconUrlTable } from '../src/types.js'
import favicons from './favicons.jsonc'

const checkList: Record<string, Record<string, unknown>> = favicons
const entries = Object.values(checkList).flatMap((ids) => Object.entries(ids))

// The number of rows each entry names: a platform, a key and, where two rows of a key differ by
// it, a variant.
const rowCounts: Record<string, number> = {}

for (const table of Object.values<AnyFaviconUrlTable>(faviconTables)) {
  for (const row of table.rows) {
    const id = row.variant
      ? `${table.platform}:${row.key}:${row.variant}`
      : `${table.platform}:${row.key}`

    rowCounts[id] = (rowCounts[id] ?? 0) + 1
  }
}

// A key with no public sample holds `false`, with its reason in a comment beside it.
const isSkip = (entry: unknown): boolean => {
  return entry === false
}

const isSample = (entry: unknown): boolean => {
  const urls = Array.isArray(entry) ? entry : [entry]

  return urls.length > 0 && urls.every((url) => isString(url) && parseUrl(url) !== undefined)
}

describe('favicons check list', () => {
  it('should hold a sample or a skip for every favicon row of every platform', () => {
    const listed = Object.fromEntries(entries)
    const value = Object.keys(rowCounts).filter((id) => listed[id] === undefined)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold one sample per row of a key', () => {
    const value = entries
      .filter(([id, entry]) => isSample(entry) && [entry].flat().length !== rowCounts[id])
      .map(([id]) => id)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })

  it('should hold only sample URLs and skips', () => {
    const value = entries
      .filter(([, entry]) => !isSkip(entry) && !isSample(entry))
      .map(([id]) => id)
    const expected: Array<string> = []

    expect(value).toEqual(expected)
  })
})
