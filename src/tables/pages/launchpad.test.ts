import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { launchpad } from './launchpad.js'

const pageCases: Array<PageCase> = [
  ['https://launchpad.net/', 'home', {}],
  ['https://bugs.launchpad.net/', 'bugsHome', {}],
  ['https://bugs.launchpad.net/ubuntu/+bug/1', 'bug', { a: 'ubuntu', bugId: '1' }],
  [
    'https://code.launchpad.net/~bzr-pqm/bzr/bzr.dev',
    'branch',
    { owner: 'bzr-pqm', project: 'bzr', branch: 'bzr.dev' },
  ],
  [
    'https://code.launchpad.net/~example/distro/series/package/branch',
    'branch',
    {
      owner: 'example',
      distribution: 'distro',
      series: 'series',
      sourcePackage: 'package',
      branch: 'branch',
    },
  ],
  [
    'https://bugs.launchpad.net/ubuntu/+source/bash',
    'sourcePackage',
    { distribution: 'ubuntu', sourcePackage: 'bash' },
  ],
  ['https://code.launchpad.net/~cjwatson', 'codePerson', { username: 'cjwatson' }],
  ['https://launchpad.net/launchpad', 'project', { project: 'launchpad' }],
  ['https://launchpad.net/example', 'project', { project: 'example' }],
  ['https://launchpad.net/~example', 'person', { username: 'example' }],
  ['https://bugs.launchpad.net/example/+bug/123', 'bug', { a: 'example', bugId: '123' }],
  ['https://bugs.launchpad.net/bugs/123', 'bug', { bugId: '123' }],
  [
    'https://bugs.launchpad.net/example/+source/package/+bug/123/comments/4',
    'bug',
    { a: 'example', b: '+source', c: 'package', bugId: '123' },
  ],
  [
    'https://bugs.launchpad.net/example/+source/package',
    'sourcePackage',
    { distribution: 'example', sourcePackage: 'package' },
  ],
  [
    'https://code.launchpad.net/~example/project/trunk',
    'branch',
    { owner: 'example', project: 'project', branch: 'trunk' },
  ],
  ['https://bugs.launchpad.net/example', 'bugsProject', { project: 'example' }],
  ['https://code.launchpad.net/example', 'codeProject', { project: 'example' }],
  ['https://bugs.launchpad.net/~example', 'bugsPerson', { username: 'example' }],
  ['https://code.launchpad.net/~example', 'codePerson', { username: 'example' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://launchpad.net/~example/', 'person', { username: 'example' }],
]

const refusedPageValues: Array<string> = [
  'https://code.launchpad.net/',
  'https://example.com/launchpad',
  'https://code.launchpad.net/~example/project/+git/project',
  'https://code.launchpad.net/~example/project',
  'https://code.launchpad.net/~example/project/trunk/+merge/123',
  'https://launchpad.net/~example/+archive',
  'https://launchpad.net/~',
  'https://launchpad.net/+login',
  'https://launchpad.net/example/+milestones',
  'https://bugs.launchpad.net/example/+bug/abc',
  'https://code.launchpad.net/bugs/123',
  'https://code.launchpad.net/example/+source/package',
  'https://answers.launchpad.net/example',
  'https://example.com/~example',
  'https://example.com/',
  'https://feeds.launchpad.net/example/announcements.atom',
  'http://feeds.launchpad.net/~example/distro/series/package/branch/branch.atom',
]

describe('launchpad', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(launchpad, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(launchpad.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://bugs.launchpad.net/ubuntu/+Bug/1'
    const page = launchpad.readUrl(value)

    expect(page?.key).toBe('bug')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(launchpad, [value, key, params], true)
    })
  })
})
