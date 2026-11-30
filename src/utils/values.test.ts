import { describe, expect, it } from 'bun:test'
import { getHostLabel, readPlusAsSpace } from './values.js'

describe('readPlusAsSpace', () => {
  it('should read a + in a named value as a space', () => {
    const value = {
      key: 'topic',
      values: {
        host: 'alice.example.com',
        topic: 'Best+of+2006',
      },
    }
    const expected = {
      key: 'topic',
      values: {
        host: 'alice.example.com',
        topic: 'Best of 2006',
      },
    }

    expect(readPlusAsSpace(value, ['topic'])).toEqual(expected)
  })

  it('should keep the escapes of a named value', () => {
    const value = {
      key: 'tag',
      values: { tag: 'ant%C3%B3nio+costa' },
    }
    const expected = {
      key: 'tag',
      values: { tag: 'ant%C3%B3nio costa' },
    }

    expect(readPlusAsSpace(value, ['tag'])).toEqual(expected)
  })

  it('should keep a + in a value it does not name', () => {
    const value = {
      key: 'tag',
      values: {
        collection: 'a+b',
        tag: 'c+d',
      },
    }
    const expected = {
      key: 'tag',
      values: {
        collection: 'a+b',
        tag: 'c d',
      },
    }

    expect(readPlusAsSpace(value, ['tag'])).toEqual(expected)
  })

  it('should keep a list value as it was', () => {
    const value = {
      key: 'tag',
      values: { tag: ['a+b'] },
    }

    expect(readPlusAsSpace(value, ['tag'])).toEqual(value)
  })

  it('should return the same read when no named value holds a +', () => {
    const value = {
      key: 'tag',
      values: { tag: 'music' },
    }

    expect(readPlusAsSpace(value, ['tag'])).toBe(value)
  })

  it('should return undefined for no read', () => {
    expect(readPlusAsSpace(undefined, ['tag'])).toBeUndefined()
  })
})

describe('getHostLabel', () => {
  it('should write each _ as -', () => {
    expect(getHostLabel('alice_b_c')).toBe('alice-b-c')
  })

  it('should write an edge _ as -', () => {
    expect(getHostLabel('_alice_')).toBe('-alice-')
  })

  it('should keep a name with no _', () => {
    expect(getHostLabel('alice')).toBe('alice')
  })
})
