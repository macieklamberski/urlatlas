import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { publicInbox } from './publicInbox.js'

const pageCases: Array<PageCase> = [
  ['https://lore.kernel.org/linux-pci/', 'inbox', { inbox: 'linux-pci' }],
  ['https://lore.kernel.org/example/lists/', 'inbox', { inbox: 'example' }],
  ['https://lore.kernel.org/linux-pci/?q=x', 'inbox', { inbox: 'linux-pci', q: 'x' }],
  [
    'https://lore.kernel.org/all/20200511194017.313c2881@xps13/T/',
    'message',
    { inbox: 'all', messageId: '20200511194017.313c2881@xps13' },
  ],
  ['https://lore.kernel.org/linux-pci/_/text/help/', 'inbox', { inbox: 'linux-pci' }],
]

const refusedPageValues: Array<string> = [
  'https://lore.kernel.org/',
  'https://lore.kernel.org/lists.html',
  'https://list.orgmode.org/',
]

describe('publicInbox', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(publicInbox, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(publicInbox.readUrl(value)).toBeUndefined()
  })

  it('should read the inbox of a self-hosted page under the folder given', () => {
    const value = 'https://mirror.b10c.me/lists/bitcoindev/'
    const expected = {
      scheme: 'https',
      host: 'mirror.b10c.me',
      base: ['lists', 'bitcoindev'],
    }
    const page = publicInbox.readUrl(value, { base: ['lists', 'bitcoindev'] })

    expect(page?.key).toBe('inbox')
    expect(page?.values).toEqual(expected)
  })

  it('should read the message of an inbox at the root of a host', () => {
    const value = 'https://list.orgmode.org/87bj9ct0ci.fsf@icloud.com/'
    const expected = {
      scheme: 'https',
      host: 'list.orgmode.org',
      messageId: '87bj9ct0ci.fsf@icloud.com',
    }
    const page = publicInbox.readUrl(value, { base: [] })

    expect(page?.key).toBe('message')
    expect(page?.values).toEqual(expected)
  })

  it('should decode the escaped slashes of a message id under the folder given', () => {
    const value =
      'https://inbox.example.com/example-mode/alice%2Fsnakemake-mode%2Fissues%2F11%2F211507107@github.com/'
    const expected = {
      scheme: 'https',
      host: 'inbox.example.com',
      base: ['example-mode'],
      messageId: 'alice/snakemake-mode/issues/11/211507107@github.com',
    }
    const page = publicInbox.readUrl(value, { base: ['example-mode'] })

    expect(page?.key).toBe('message')
    expect(page?.values).toEqual(expected)
  })

  it('should read a segment without an @ after the folder as the inbox', () => {
    const value = 'https://lore.barebox.org/barebox/_/text/color/'
    const page = publicInbox.readUrl(value, { base: ['barebox'] })

    expect(page?.key).toBe('inbox')
  })

  it('should read the folder of an inbox from its help page on any host', () => {
    const value = 'https://example.org/lists/emacs/_/text/help/'
    const expected = {
      scheme: 'https',
      host: 'example.org',
      base: ['lists', 'emacs'],
    }
    const page = publicInbox.readUrl(value, { isAnyHost: true })

    expect(page?.key).toBe('help')
    expect(page?.values).toEqual(expected)
  })

  it('should read the help page of an inbox at the root of a host on any host', () => {
    const value = 'https://example.org/_/text/help'
    const expected = {
      scheme: 'https',
      host: 'example.org',
    }
    const page = publicInbox.readUrl(value, { isAnyHost: true })

    expect(page?.key).toBe('help')
    expect(page?.values).toEqual(expected)
  })

  it('should return undefined for a file as the folder', () => {
    const value = 'https://list.orgmode.org/lists.html'

    expect(publicInbox.readUrl(value, { base: ['lists.html'] })).toBeUndefined()
  })

  it('should build an inbox on lore.kernel.org with its trailing slash', () => {
    const value = { inbox: 'barebox' }
    const expected = 'https://lore.kernel.org/barebox/'

    expect(publicInbox.buildUrl('inbox', value)).toBe(expected)
  })

  it('should build an inbox in a folder with its trailing slash', () => {
    const value = {
      scheme: 'https',
      host: 'example.org',
      base: ['barebox'],
    }
    const expected = 'https://example.org/barebox/'

    expect(publicInbox.buildUrl('inbox', value)).toBe(expected)
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.org/_/Text/help'
    const options = { isAnyHost: true }
    const page = publicInbox.readUrl(value, options)

    expect(page?.key).toBe('help')
    expect(page?.isLenientMatch).toBe(true)
  })

  it('should read a long run of at signs before a line break without slowing down', () => {
    const value = `https://lore.kernel.org/list/${'@'.repeat(200_000)}%0A!/`
    const page = publicInbox.readUrl(value)

    expect(page?.key).toBe('message')
  })
})
