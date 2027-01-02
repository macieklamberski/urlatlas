import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { obsidianCommunity } from './obsidianCommunity.js'

const pageCases: Array<PageCase> = [
  ['https://community.obsidian.md/', 'home', {}],
  ['https://community.obsidian.md/plugins', 'plugins', {}],
  ['https://community.obsidian.md/themes', 'themes', {}],
  ['https://community.obsidian.md/plugins/homepage', 'plugin', { plugin: 'homepage' }],
  ['https://community.obsidian.md/themes/minimal', 'theme', { theme: 'minimal' }],
  ['https://community.obsidian.md/users/akifyss', 'user', { user: 'akifyss' }],
  ['https://community.obsidian.md/categories/tasks', 'category', { category: 'tasks' }],
  ['https://community.obsidian.md/plugins/feed.xml', 'plugins', {}],
  ['https://community.obsidian.md/themes/feed.xml', 'themes', {}],
  ['https://community.obsidian.md/plugins/homepage/feed.xml', 'plugin', { plugin: 'homepage' }],
  ['https://community.obsidian.md/themes/minimal/feed.xml', 'theme', { theme: 'minimal' }],
  ['https://community.obsidian.md/users/akifyss/feed.xml', 'user', { user: 'akifyss' }],
  ['https://community.obsidian.md/categories/tasks/feed.xml', 'category', { category: 'tasks' }],
  ['https://community.obsidian.md/categories', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://community.obsidian.md/plugins/homepage/', 'plugin', { plugin: 'homepage' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://community.obsidian.md/plugins/feed.xml', 'https://community.obsidian.md/plugins'],
  ['https://community.obsidian.md/themes/feed.xml', 'https://community.obsidian.md/themes'],
  [
    'https://community.obsidian.md/plugins/homepage/feed.xml',
    'https://community.obsidian.md/plugins/homepage',
  ],
  [
    'https://community.obsidian.md/themes/minimal/feed.xml',
    'https://community.obsidian.md/themes/minimal',
  ],
  [
    'https://community.obsidian.md/users/akifyss/feed.xml',
    'https://community.obsidian.md/users/akifyss',
  ],
  [
    'https://community.obsidian.md/categories/tasks/feed.xml',
    'https://community.obsidian.md/categories/tasks',
  ],
  ['https://community.obsidian.md/categories', 'https://community.obsidian.md/'],
]

describe('obsidianCommunity', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(obsidianCommunity, [value, key, params], false)
  })

  it('should return undefined for the host with www in front', () => {
    const value = 'https://www.community.obsidian.md/plugins/homepage'

    expect(obsidianCommunity.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(obsidianCommunity, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(obsidianCommunity.getMainUrl(value)).toBe(expected)
  })
})
