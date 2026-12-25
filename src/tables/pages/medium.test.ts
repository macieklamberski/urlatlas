import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { medium } from './medium.js'

const pageCases: Array<PageCase> = [
  ['https://medium.com/@bob', 'user', { username: 'bob' }],
  ['https://medium.com/@bob/some-article', 'user', { username: 'bob' }],
  ['https://medium.com/tag/javascript', 'tag', { tag: 'javascript' }],
  ['https://medium.com/topic/machine-learning', 'tag', { tag: 'machine-learning' }],
  ['https://medium.com/topic/editors-picks', 'app', {}],
  ['https://medium.com/topic/editors-picks/', 'app', {}],
  ['https://medium.com/topic/popular', 'app', {}],
  ['https://medium.com/m/signin', 'app', {}],
  ['https://medium.com/p/3f6a1b2c4d5e', 'post', { id: '3f6a1b2c4d5e' }],
  [
    'https://medium.com/towards-data-science',
    'publication',
    { publication: 'towards-data-science' },
  ],
  ['https://medium.com/12345', 'publication', { publication: '12345' }],
  [
    'https://medium.com/towards-data-science/tagged/machine-learning',
    'publication',
    { publication: 'towards-data-science', tag: 'machine-learning' },
  ],
  [
    'https://alice.medium.com/some-article',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'https' },
  ],
  [
    'https://alice.medium.com',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'https' },
  ],
  [
    'https://alice.medium.com/tagged/engineering',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', tag: 'engineering', scheme: 'https' },
  ],
  [
    'http://alice.medium.com/some-article',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', scheme: 'http' },
  ],
  ['https://medium.com/tag/caf%C3%A9', 'tag', { tag: 'café' }],
  ['https://medium.com/feed/@bob', 'user', { username: 'bob' }],
  ['https://medium.com/feed/tag/javascript', 'tag', { tag: 'javascript' }],
  [
    'https://medium.com/feed/towards-data-science',
    'publication',
    { publication: 'towards-data-science' },
  ],
  [
    'https://medium.com/feed/towards-data-science/tagged/machine-learning',
    'publication',
    { publication: 'towards-data-science', tag: 'machine-learning' },
  ],
  ['https://medium.com/@', 'publication', { publication: '@' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://medium.com/Tag/javascript', 'tag', { tag: 'javascript' }],
  ['https://www.medium.com/topic/technology', 'tag', { tag: 'technology' }],
  [
    'https://medium.com/towards-data-science/Tagged/machine-learning',
    'publication',
    { publication: 'towards-data-science', tag: 'machine-learning' },
  ],
  [
    'https://alice.medium.com/Tagged/engineering',
    'subdomain',
    { subdomain: 'alice', domain: 'medium.com', tag: 'engineering', scheme: 'https' },
  ],
  ['https://www.medium.com/@bob', 'user', { username: 'bob' }],
  [
    'https://www.medium.com/towards-data-science',
    'publication',
    { publication: 'towards-data-science' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://a.b.medium.com',
  'https://medium.com',
  'https://medium.com/',
  'https://example.com/@bob',
]

describe('medium', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(medium, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(medium.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(medium, [value, key, params], true)
    })
  })
})
