import { describe, expect, it } from 'bun:test'
import { defineTable } from 'urlmason'
import { getHostLabel, readPlusAsSpace } from './values.js'

describe('readPlusAsSpace', () => {
  const topics = defineTable([{ key: 'topic', main: 'https://{host}/topics/{topic}/' }], {
    hosts: { exact: ['alice.example.com'] },
  })
  const tailTopics = defineTable(
    [{ key: 'topic', main: 'https://{host}/topics/{topic}{/tail*}' }],
    { hosts: { exact: ['alice.example.com'] } },
  )
  const tags = defineTable([{ key: 'tag', main: 'https://example.com/tag/{+tag}' }])
  const collections = defineTable([
    { key: 'tag', main: 'https://example.com/{collection}/tag/{tag}' },
  ])
  const lists = defineTable([{ key: 'tag', main: 'https://example.com/tags{/tag*}' }])

  it('should read a raw + in a named value as a space', () => {
    const match = topics.readUrl('https://alice.example.com/topics/Best+of+2006/')
    const read = readPlusAsSpace(match, ['topic'])

    expect(read?.values.topic).toBe('Best of 2006')
  })

  it('should read a raw + as a space in a value behind an open tail', () => {
    const match = tailTopics.readUrl('https://alice.example.com/topics/Best+of+2006/page/2')
    const read = readPlusAsSpace(match, ['topic'])

    expect(read?.values.topic).toBe('Best of 2006')
  })

  it('should keep a + the URL writes as %2B as a plus', () => {
    const match = topics.readUrl('https://alice.example.com/topics/C%2B%2B+code/')
    const read = readPlusAsSpace(match, ['topic'])

    expect(read?.values.topic).toBe('C++ code')
  })

  it('should return the same read when every + in a named value is written %2B', () => {
    const match = topics.readUrl('https://alice.example.com/topics/C%2B%2B/')

    expect(readPlusAsSpace(match, ['topic'])).toBe(match)
  })

  it('should read a raw + in a value read as written as a space, escapes kept', () => {
    const match = tags.readUrl('https://example.com/tag/ant%C3%B3nio+costa')
    const read = readPlusAsSpace(match, ['tag'])

    expect(read?.values.tag).toBe('ant%C3%B3nio costa')
  })

  it('should keep %2B in a value read as written', () => {
    const match = tags.readUrl('https://example.com/tag/C%2B%2B+code')
    const read = readPlusAsSpace(match, ['tag'])

    expect(read?.values.tag).toBe('C%2B%2B code')
  })

  it('should keep a + in a value it does not name', () => {
    const match = collections.readUrl('https://example.com/a+b/tag/c+d')
    const read = readPlusAsSpace(match, ['tag'])
    const expected = {
      collection: 'a+b',
      tag: 'c d',
    }

    expect(read?.values).toEqual(expected)
  })

  it('should return the same read for a list value', () => {
    const match = lists.readUrl('https://example.com/tags/a+b')

    expect(readPlusAsSpace(match, ['tag'])).toBe(match)
  })

  it('should return the same read when no named value holds a +', () => {
    const match = topics.readUrl('https://alice.example.com/topics/music/')

    expect(readPlusAsSpace(match, ['topic'])).toBe(match)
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
