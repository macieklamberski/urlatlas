import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { jira } from './jira.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/projects/ABC/repos',
    'repos',
    { key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/',
    'cloud',
    { tenant: 'example', domain: 'atlassian.net', scheme: 'https' },
  ],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'http', host: 'example.atlassian.net' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'cloud',
    {
      tenant: 'carolsoft',
      domain: 'atlassian.net',
      scheme: 'https',
    },
  ],
  [
    'https://example.atlassian.net/jira/your-work',
    'app',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/secure/Dashboard.jspa',
    'app',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.atlassian.net/browse/ABC-1',
  'https://a.b.atlassian.net/browse/ABC-1',
  'https://jira.example.org/browse/ABC-1',
  'https://jira.example.org/projects/ABC',
  'https://jira.example.org/Projects/ABC',
  'https://example.org/jira',
  'https://example.org/Jira',
  'https://code.example.org/projects/ABC/repos/app',
  'https://wiki.example.org/display/DOCS',
  'https://jira.example.org/secure/Dashboard.jspa',
  'https://example.org/jira/browse/ABC-1',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://www.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'www.atlassian.net' },
  ],
  [
    'https://a.b.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'a.b.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://jira.example.org/projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://code.example.org/projects/ABC/repos/app',
    'repos',
    { key: 'ABC', scheme: 'https', host: 'code.example.org' },
  ],
  ['https://wiki.example.org/display/DOCS', 'site', { scheme: 'https', host: 'wiki.example.org' }],
  [
    'https://jira.example.org/secure/Dashboard.jspa',
    'app',
    { scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'project',
    {
      a: 'jira',
      b: 'software',
      key: 'ABC',
      scheme: 'https',
      host: 'example.atlassian.net',
    },
  ],
  [
    'https://example.org/jira/browse/ABC-1',
    'issue',
    { a: 'jira', key: 'ABC', number: '1', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.atlassian.net/', 'site', { scheme: 'https', host: 'example.atlassian.net' }],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'http', host: 'example.atlassian.net' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'site',
    { scheme: 'https', host: 'carolsoft.atlassian.net' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/Projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/Jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
]

const rootPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC',
    'project',
    { a: 'jira', b: 'software', key: 'ABC', scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://www.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'www.atlassian.net' },
  ],
  [
    'https://a.b.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'a.b.atlassian.net' },
  ],
  [
    'https://example.atlassian.net/wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://jira.example.org/projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://code.example.org/projects/ABC/repos/app',
    'repos',
    { key: 'ABC', scheme: 'https', host: 'code.example.org' },
  ],
  ['https://wiki.example.org/display/DOCS', 'site', { scheme: 'https', host: 'wiki.example.org' }],
  [
    'https://jira.example.org/secure/Dashboard.jspa',
    'app',
    { scheme: 'https', host: 'jira.example.org' },
  ],
  [
    'https://example.atlassian.net/jira/software/projects/ABC/boards/1',
    'project',
    {
      a: 'jira',
      b: 'software',
      key: 'ABC',
      scheme: 'https',
      host: 'example.atlassian.net',
    },
  ],
  [
    'https://example.org/jira/browse/ABC-1',
    'issue',
    { a: 'jira', key: 'ABC', number: '1', scheme: 'https', host: 'example.org' },
  ],
  ['https://example.atlassian.net/', 'site', { scheme: 'https', host: 'example.atlassian.net' }],
  [
    'http://example.atlassian.net/browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'http', host: 'example.atlassian.net' },
  ],
  [
    'https://carolsoft.atlassian.net/plugins/servlet/streams?key=XWS',
    'site',
    { scheme: 'https', host: 'carolsoft.atlassian.net' },
  ],
]

const edgeRootPageCases: Array<PageCase> = [
  [
    'https://example.atlassian.net/Wiki/spaces/DOCS',
    'confluence',
    { scheme: 'https', host: 'example.atlassian.net' },
  ],
  [
    'https://jira.example.org/Projects/ABC',
    'project',
    { key: 'ABC', scheme: 'https', host: 'jira.example.org' },
  ],
  ['https://example.org/Jira', 'app', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.atlassian.net/Browse/ABC-1',
    'issue',
    { key: 'ABC', number: '1', scheme: 'https', host: 'example.atlassian.net' },
  ],
]

describe('jira', () => {
  it('should drop an account login from the main URL of a page', () => {
    const value = 'https://jira.example.org/browse/TST-1?os_username=alice&os_password=abc123'
    const expected = 'https://jira.example.org/browse/TST-1'

    expect(jira.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it('should keep the comment anchor behind an account login', () => {
    const value =
      'https://jira.example.org/browse/TST-1?os_username=alice&os_password=abc123#comment-12'
    const expected = 'https://jira.example.org/browse/TST-1#comment-12'

    expect(jira.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(jira, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(jira.readUrl(value)).toBeUndefined()
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(jira, [value, key, params], false, { isAnyHost: true })
  })

  it.each(rootPageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(jira, [value, key, params], false, { base: [] })
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.atlassian.net/Browse/ABC-1'
    const options = { isAnyHost: true }
    const page = jira.readUrl(value, options)

    expect(page?.key).toBe('issue')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(jira, [value, key, params], true)
    })

    it.each(edgeAnyHostPageCases)(
      'should read %s as the %s page on any host',
      (value, key, params) => {
        expectRead(jira, [value, key, params], true, { isAnyHost: true })
      },
    )

    it.each(edgeRootPageCases)(
      'should read %s as the %s page under its origin',
      (value, key, params) => {
        expectRead(jira, [value, key, params], true, { base: [] })
      },
    )
  })
})
