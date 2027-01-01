import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { buddypress } from './buddypress.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.com/members/anna/groups/', 'https://example.com/members/anna/'],
  ['https://example.com/groups/gardening/members/', 'https://example.com/groups/gardening/'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/members/anna/',
    'member',
    { member: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/members/anna/groups/',
    'member',
    { member: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/forum/members/anna/',
    'member',
    { member: 'anna', scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
  [
    'https://example.com/members/anna/activity/feed/',
    'member',
    { member: 'anna', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/groups/gardening/',
    'group',
    { group: 'gardening', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/groups/gardening/members/',
    'group',
    { group: 'gardening', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/groups/gardening/feed/',
    'group',
    { group: 'gardening', scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/activity/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/Members/anna/',
    'member',
    { member: 'anna', scheme: 'https', host: 'example.com' },
  ],
]

describe('buddypress', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(buddypress, [value, key, params], false, { isAnyHost: true })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(buddypress, [value, key, params], true, { isAnyHost: true })
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    const options = { isAnyHost: true }

    expect(buddypress.getMainUrl(value, options)).toBe(expected)
  })
})
