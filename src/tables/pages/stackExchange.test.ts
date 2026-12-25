import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { stackExchange } from './stackExchange.js'

const pageCases: Array<PageCase> = [
  [
    'https://stackoverflow.com/questions/tagged/javascript?tab=Newest',
    'tag',
    { scheme: 'https', host: 'stackoverflow.com', tag: 'javascript', sort: 'Newest' },
  ],
  [
    'https://stackoverflow.com/questions/tagged/javascript?sort=votes&tab=active',
    'tag',
    { scheme: 'https', host: 'stackoverflow.com', tag: 'javascript', sort: 'votes' },
  ],
  [
    'https://stackoverflow.com/questions/tagged/c%23',
    'tag',
    { scheme: 'https', host: 'stackoverflow.com', tag: 'c#' },
  ],
  [
    'https://askubuntu.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'askubuntu.com', tag: 'bash' },
  ],
  [
    'https://unix.stackexchange.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'unix.stackexchange.com', tag: 'bash' },
  ],
  [
    'https://meta.stackexchange.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'meta.stackexchange.com', tag: 'bash' },
  ],
  [
    'https://ru.meta.stackoverflow.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'ru.meta.stackoverflow.com', tag: 'bash' },
  ],
  [
    'https://meta.serverfault.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'meta.serverfault.com', tag: 'bash' },
  ],
  [
    'https://meta.superuser.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'meta.superuser.com', tag: 'bash' },
  ],
  [
    'https://meta.askubuntu.com/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'meta.askubuntu.com', tag: 'bash' },
  ],
  [
    'https://meta.mathoverflow.net/questions/tagged/bash',
    'tag',
    { scheme: 'https', host: 'meta.mathoverflow.net', tag: 'bash' },
  ],
  [
    'https://ru.stackoverflow.com/users/1/alice',
    'user',
    { scheme: 'https', host: 'ru.stackoverflow.com', userId: '1' },
  ],
  [
    'https://stackoverflow.com/collectives/google-cloud',
    'collective',
    { scheme: 'https', host: 'stackoverflow.com', collective: 'google-cloud' },
  ],
  [
    'https://music.meta.stackexchange.com/',
    'home',
    { scheme: 'https', host: 'music.meta.stackexchange.com' },
  ],
  ['https://stackexchange.com/', 'home', { scheme: 'https' }],
  [
    'https://stackoverflow.com/questions/1',
    'question',
    { scheme: 'https', host: 'stackoverflow.com', questionId: '1' },
  ],
  [
    'https://serverfault.com/questions/123/title',
    'question',
    { scheme: 'https', host: 'serverfault.com', questionId: '123' },
  ],
  [
    'https://superuser.com/users/42/alice',
    'user',
    { scheme: 'https', host: 'superuser.com', userId: '42' },
  ],
  [
    'https://stackapps.com/questions/tagged/script',
    'tag',
    { scheme: 'https', host: 'stackapps.com', tag: 'script' },
  ],
  [
    'https://mathoverflow.net/questions/tagged/ag.algebraic-geometry',
    'tag',
    { scheme: 'https', host: 'mathoverflow.net', tag: 'ag.algebraic-geometry' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.stackoverflow.com/questions/123/title',
    'question',
    { scheme: 'https', host: 'stackoverflow.com', questionId: '123' },
  ],
  ['https://www.stackexchange.com/', 'home', { scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://stackoverflow.com/questions/abc',
  'https://stackoverflow.com/about',
  'https://stackexchange.com/users/1',
  'https://a.b.stackoverflow.com/',
  'https://example.com/',
  'https://stackoverflow.com/questions/12345abc',
  'https://superuser.com/users/42abc',
]

describe('stackExchange', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://stackoverflow.com/Questions/tagged/javascript'
    const expected = 'tag'
    const page = stackExchange.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(stackExchange, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(stackExchange.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(stackExchange, [value, key, params], true)
    })
  })
})
