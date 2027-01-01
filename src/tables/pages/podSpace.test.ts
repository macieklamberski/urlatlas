import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { podSpace } from './podSpace.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://pod.space/tugget/1-valkomna-till-tugget', 'https://play.pod.space/tugget'],
  ['https://feed.pod.space/dagenstech', 'https://play.pod.space/dagenstech'],
]

const pageCases: Array<PageCase> = [
  ['https://play.pod.space/dagenstech', 'show', { show: 'dagenstech', scheme: 'https' }],
  [
    'https://pod.space/dagenstech',
    'show',
    { host: 'pod.space', show: 'dagenstech', scheme: 'https' },
  ],
  [
    'https://www.pod.space/dagenstech',
    'show',
    { host: 'www.pod.space', show: 'dagenstech', scheme: 'https' },
  ],
  [
    'https://feed.pod.space/dagenstech',
    'show',
    { host: 'feed.pod.space', show: 'dagenstech', scheme: 'https' },
  ],
  [
    'https://pod.space/tugget/1-valkomna-till-tugget',
    'show',
    { host: 'pod.space', show: 'tugget', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  ['https://play.pod.space/dagenstech/', 'show', { show: 'dagenstech', scheme: 'https' }],
]

describe('pod-space', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(podSpace, [value, key, params], false)
  })

  it('should return undefined for the front page', () => {
    const value = 'https://pod.space/'

    expect(podSpace.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(podSpace, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(podSpace.getMainUrl(value)).toBe(expected)
  })
})
