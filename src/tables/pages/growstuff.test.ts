import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { growstuff } from './growstuff.js'

const pageCases: Array<PageCase> = [
  ['https://www.growstuff.org/', 'home', {}],
  ['https://www.growstuff.org/members/Shiny', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/members/Shiny.rss', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/members/Shiny/posts.rss', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/members/Shiny/plantings.rss', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/members/Shiny/harvests.rss', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/members/Shiny/seeds.rss', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/posts?author=Shiny', 'member', { member: 'Shiny' }],
  ['https://www.growstuff.org/posts', 'posts', {}],
  ['https://www.growstuff.org/posts.rss', 'posts', {}],
  ['https://www.growstuff.org/comments', 'comments', {}],
  ['https://www.growstuff.org/comments.rss', 'comments', {}],
  ['https://www.growstuff.org/crops', 'crops', {}],
  ['https://www.growstuff.org/crops.rss', 'crops', {}],
  ['https://www.growstuff.org/plantings', 'plantings', {}],
  ['https://www.growstuff.org/plantings.rss', 'plantings', {}],
  ['https://www.growstuff.org/harvests', 'harvests', {}],
  ['https://www.growstuff.org/harvests.rss', 'harvests', {}],
  ['https://www.growstuff.org/seeds', 'seeds', {}],
  ['https://www.growstuff.org/seeds.rss', 'seeds', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.growstuff.org/members/Shiny/', 'member', { member: 'Shiny' }],
  ['https://growstuff.org/members/Shiny', 'member', { member: 'Shiny' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.growstuff.org/members/Shiny.rss', 'https://www.growstuff.org/members/Shiny'],
  ['https://www.growstuff.org/members/Shiny/posts', 'https://www.growstuff.org/members/Shiny'],
  ['https://www.growstuff.org/posts?author=Shiny', 'https://www.growstuff.org/members/Shiny'],
  ['https://www.growstuff.org/posts.rss', 'https://www.growstuff.org/posts'],
  ['https://growstuff.org/members/Shiny', 'https://www.growstuff.org/members/Shiny'],
]

describe('growstuff', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(growstuff, [value, key, params], false)
  })

  it('should return undefined for a post', () => {
    const value = 'https://www.growstuff.org/posts/shiny-20260411-seedlings'

    expect(growstuff.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a crop', () => {
    const value = 'https://www.growstuff.org/crops/tomato'

    expect(growstuff.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(growstuff, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(growstuff.getMainUrl(value)).toBe(expected)
  })
})
