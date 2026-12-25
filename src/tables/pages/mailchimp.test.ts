import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mailchimp } from './mailchimp.js'

const pageCases: Array<PageCase> = [
  [
    'https://us1.campaign-archive.com/?u=abc&id=def',
    'campaign',
    { host: 'us1.campaign-archive.com', userId: 'abc', campaignId: 'def', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/?u=abc123def456&id=9a8b7c6d5e',
    'campaign',
    {
      host: 'us1.campaign-archive.com',
      userId: 'abc123def456',
      campaignId: '9a8b7c6d5e',
      scheme: 'https',
    },
  ],
  [
    'https://us17.campaign-archive.com/?u=abc123&id=def456&e=xyz',
    'campaign',
    { host: 'us17.campaign-archive.com', userId: 'abc123', campaignId: 'def456', scheme: 'https' },
  ],
  [
    'https://us17.campaign-archive.com/?u=abc123&id=def456',
    'campaign',
    { host: 'us17.campaign-archive.com', userId: 'abc123', campaignId: 'def456', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/feed?u=abc&id=def',
    'archive',
    { userId: 'abc', listId: 'def', scheme: 'https', host: 'us1.campaign-archive.com' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://us1.campaign-archive.com/home/?u=abc&id=def',
    'archive',
    { host: 'us1.campaign-archive.com', userId: 'abc', listId: 'def', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/home/?u=abc123def456&id=0f1e2d3c4b',
    'archive',
    {
      host: 'us1.campaign-archive.com',
      userId: 'abc123def456',
      listId: '0f1e2d3c4b',
      scheme: 'https',
    },
  ],
  [
    'https://us17.campaign-archive.com/home/?u=abc123&id=def456',
    'archive',
    { host: 'us17.campaign-archive.com', userId: 'abc123', listId: 'def456', scheme: 'https' },
  ],
  [
    'https://us1.campaign-archive.com/home/?u=abc&id=def%23x',
    'archive',
    { host: 'us1.campaign-archive.com', userId: 'abc', listId: 'def#x', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://us1.campaign-archive.com/home/?u=abc',
  'https://example.com/',
  'https://us17.campaign-archive.com/?u=abc123',
  'https://us17.campaign-archive.com/',
  'https://example.com/?u=abc123&id=def456',
]

describe('mailchimp', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(mailchimp, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(mailchimp.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://us1.campaign-archive.com/Home/?u=abc&id=def'
    const page = mailchimp.readUrl(value)

    expect(page?.key).toBe('archive')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(mailchimp, [value, key, params], true)
    })
  })
})
