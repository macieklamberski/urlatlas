import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { thinglink } from './thinglink.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://cdn.thinglink.me/api/image/853609259307368449/1024/10/scaletowidth',
    'scene',
    { scheme: 'https', sceneId: '853609259307368449' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://cdn.thinglink.me/api/image/1349876451188408322/1024/10/scaletowidth',
  'https://cdn.thinglink.me/api/image/85360925930736844x/1024/10/scaletowidth', // Constructed.
]

describe('thinglink', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(thinglink, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(thinglink.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a scene', () => {
    const values = { sceneId: '853609259307368449' }
    const expected = 'https://cdn.thinglink.me/api/image/853609259307368449/1024/10/scaletowidth'

    expect(thinglink.buildUrl('scene', values)).toBe(expected)
  })
})
