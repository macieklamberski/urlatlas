import { describe, expect, it } from 'bun:test'
import { flattenPathPairs, type PathPair, parsePathPairs } from './pairs.js'

describe('parsePathPairs', () => {
  it('should pair the segments in the order written', () => {
    const value = ['searchtype', 'collection', 'id', '55']
    const expected: Array<PathPair> = [
      ['searchtype', 'collection'],
      ['id', '55'],
    ]

    expect(parsePathPairs(value)).toEqual(expected)
  })

  it('should keep the case of a key and a value', () => {
    const value = ['SearchType', 'Collection']
    const expected: Array<PathPair> = [['SearchType', 'Collection']]

    expect(parsePathPairs(value)).toEqual(expected)
  })

  it('should keep a repeated key as two pairs', () => {
    const value = ['doctypefq', 'article', 'doctypefq', 'book']
    const expected: Array<PathPair> = [
      ['doctypefq', 'article'],
      ['doctypefq', 'book'],
    ]

    expect(parsePathPairs(value)).toEqual(expected)
  })

  it('should return an empty list for no segments', () => {
    const value: Array<string> = []
    const expected: Array<PathPair> = []

    expect(parsePathPairs(value)).toEqual(expected)
  })

  it('should return undefined for a key with no value', () => {
    const value = ['searchtype', 'collection', 'id']

    expect(parsePathPairs(value)).toBeUndefined()
  })
})

describe('flattenPathPairs', () => {
  it('should list the segments of the pairs in the order given', () => {
    const value: Array<PathPair> = [
      ['searchtype', 'simple'],
      ['query', '*:*'],
    ]
    const expected = ['searchtype', 'simple', 'query', '*:*']

    expect(flattenPathPairs(value)).toEqual(expected)
  })

  it('should return an empty list for no pairs', () => {
    const value: Array<PathPair> = []
    const expected: Array<string> = []

    expect(flattenPathPairs(value)).toEqual(expected)
  })
})
