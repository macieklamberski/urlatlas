import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { project365 } from './project365.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://365project.org/annymalla/365/2026-12-27', 'https://365project.org/annymalla'],
  ['https://365project.org/media/flashback/annymalla', 'https://365project.org/annymalla'],
  ['https://365project.org/browse/latest/feed', 'https://365project.org/browse/latest'],
  ['https://365project.org/tags/flower?page=2', 'https://365project.org/'],
]

const pageCases: Array<PageCase> = [
  ['https://365project.org/annymalla', 'member', { username: 'annymalla', scheme: 'https' }],
  [
    'https://365project.org/annymalla/365/2026-12-27',
    'member',
    { username: 'annymalla', scheme: 'https' },
  ],
  ['https://365project.org/annymalla/feed', 'member', { username: 'annymalla', scheme: 'https' }],
  [
    'https://365project.org/media/flashback/annymalla',
    'member',
    { username: 'annymalla', scheme: 'https' },
  ],
  ['https://365project.org/browse/latest', 'latest-photos', { scheme: 'https' }],
  ['https://365project.org/browse/latest/feed', 'latest-photos', { scheme: 'https' }],
  ['https://365project.org/', 'home', { scheme: 'https' }],
  ['https://365project.org/account/upgrade', 'home', { scheme: 'https' }],
  ['https://365project.org/blog/whats-trending', 'home', { scheme: 'https' }],
  ['https://365project.org/browse/popular', 'home', { scheme: 'https' }],
  ['https://365project.org/cameras', 'home', { scheme: 'https' }],
  ['https://365project.org/discuss/general', 'home', { scheme: 'https' }],
  ['https://365project.org/invite', 'home', { scheme: 'https' }],
  ['https://365project.org/search', 'home', { scheme: 'https' }],
  ['https://365project.org/signin', 'home', { scheme: 'https' }],
  ['https://365project.org/signup', 'home', { scheme: 'https' }],
  ['https://365project.org/store/ace-member-1-year', 'home', { scheme: 'https' }],
  ['https://365project.org/support/terms', 'home', { scheme: 'https' }],
  ['https://365project.org/tags/flower', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://365project.org/Annymalla', 'member', { username: 'annymalla', scheme: 'https' }],
  ['https://365project.org/annymalla/', 'member', { username: 'annymalla', scheme: 'https' }],
  ['https://www.365project.org/annymalla', 'member', { username: 'annymalla', scheme: 'https' }],
]

describe('project-365', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(project365, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(project365, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(project365.getMainUrl(value)).toBe(expected)
  })
})
