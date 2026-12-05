import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { githubGist } from './githubGist.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.pibb',
    'gist',
    { username: 'octocat', id: '6cad326836d38bd3a7ae' },
  ],
  [
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.pibb?file=test.kt',
    'gist',
    { username: 'doridori', id: '4acb19b6ac4e965552ba6961e1bc9054', file: 'test.kt' },
  ],
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.js',
    'gist',
    { username: 'octocat', id: '6cad326836d38bd3a7ae' },
  ],
  [
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.js?file=reduce.kt',
    'gist',
    { username: 'doridori', id: '4acb19b6ac4e965552ba6961e1bc9054', file: 'reduce.kt' },
  ],
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae',
    'gist',
    { username: 'octocat', id: '6cad326836d38bd3a7ae' },
  ],
  ['https://gist.github.com/6cad326836d38bd3a7ae.pibb', 'gist', { id: '6cad326836d38bd3a7ae' }],
  ['https://gist.github.com/6cad326836d38bd3a7ae.js', 'gist', { id: '6cad326836d38bd3a7ae' }],
  [
    'https://gist.github.com/4acb19b6ac4e965552ba6961e1bc9054.js?file=test.kt',
    'gist',
    { id: '4acb19b6ac4e965552ba6961e1bc9054', file: 'test.kt' },
  ],
  ['https://gist.github.com/5362350.js', 'gist', { id: '5362350' }],
  ['https://gist.github.com/5362350', 'gist', { id: '5362350' }],
  ['https://gist.github.com/6CAD326836D38BD3A7AE.js', 'gist', { id: '6CAD326836D38BD3A7AE' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae/',
    'gist',
    { username: 'octocat', id: '6cad326836d38bd3a7ae' },
  ],
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.JS',
    'gist',
    { username: 'octocat', id: '6cad326836d38bd3a7ae' },
  ],
  [
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.js?ts=2&amp;file=test.kt',
    'gist',
    { username: 'doridori', id: '4acb19b6ac4e965552ba6961e1bc9054', file: 'test.kt' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://gist.github.com/octocat',
  'https://gist.github.com/discover',
  'https://gist.github.com/octocat/starred',
  'https://gist.github.com/robots.txt',
  'https://gist.github.com/octocat/6cad326836d38bd3a7ae/revisions',
  'https://gist.github.com/octocat/6cad326836d38bd3a7ae.json',
  'https://github.com/octocat/6cad326836d38bd3a7ae.js',
  'https://evil.test/octocat/6cad326836d38bd3a7ae.js',
  'https://gist.github.com.evil.test/octocat/6cad326836d38bd3a7ae.js',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.js',
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.pibb',
  ],
  [
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.js?file=test.kt',
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.pibb?file=test.kt',
  ],
  [
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae',
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.pibb',
  ],
  [
    'https://gist.github.com/6cad326836d38bd3a7ae.js',
    'https://gist.github.com/6cad326836d38bd3a7ae.pibb',
  ],
  ['https://gist.github.com/5362350', 'https://gist.github.com/5362350.pibb'],
  [
    'http://gist.github.com/octocat/6cad326836d38bd3a7ae.js',
    'https://gist.github.com/octocat/6cad326836d38bd3a7ae.pibb',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.js?file=test.kt&amp;ts=2',
    'https://gist.github.com/doridori/4acb19b6ac4e965552ba6961e1bc9054.pibb?file=test.kt',
  ],
]

describe('githubGist', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(githubGist, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(githubGist.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(githubGist, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(githubGist, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(githubGist, [value, expected], true)
    })
  })
})
