import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { codesandbox } from './codesandbox.js'

const playerCases: Array<PlayerCase> = [
  ['https://codesandbox.io/embed/column-layout-3ihtm', 'sandbox', { id: 'column-layout-3ihtm' }],
  ['https://codesandbox.io/embed/3ihtm', 'sandbox', { id: '3ihtm' }],
  [
    'https://codesandbox.io/embed/NkB6R6O2L?module=wRo98&autoresize=1&hidenavigation=1',
    'sandbox',
    { id: 'NkB6R6O2L', module: 'wRo98' },
  ],
  ['https://codesandbox.io/s/column-layout-3ihtm', 'sandbox', { id: 'column-layout-3ihtm' }],
  ['https://codesandbox.io/embed/new', 'sandbox', { id: 'new' }],
  [
    'https://codesandbox.io/p/sandbox/wizardly-wildflower-nrhln8?embed=1',
    'project',
    { kind: 'sandbox', id: 'wizardly-wildflower-nrhln8' },
  ],
  [
    'https://codesandbox.io/p/sandbox/wizardly-wildflower-nrhln8?file=/src/index.js&embed=1',
    'project',
    { kind: 'sandbox', id: 'wizardly-wildflower-nrhln8', file: '/src/index.js' },
  ],
  [
    'https://codesandbox.io/p/devbox/optimistic-nova-544ck6',
    'project',
    { kind: 'devbox', id: 'optimistic-nova-544ck6' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.codesandbox.io/embed/column-layout-3ihtm',
    'sandbox',
    { id: 'column-layout-3ihtm' },
  ],
  ['https://codesandbox.io/embed/column-layout-3ihtm/', 'sandbox', { id: 'column-layout-3ihtm' }],
  [
    'https://codesandbox.io/embed/lazy-loading-composable-state-y722d?fontsize=14&amp;module=a1',
    'sandbox',
    { id: 'lazy-loading-composable-state-y722d', module: 'a1' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://codesandbox.io/',
  'https://codesandbox.io/embed/github/crimx/observable-hooks/tree/master/examples/pomodoro-timer',
  'https://codesandbox.io/s/github/reduxjs/redux-essentials-example-app',
  'https://codesandbox.io/api/v1/sandboxes/define?parameters=N4IgZglgNgpg',
  'https://codesandbox.io/embed/favicon.ico',
  'https://sse.codesandbox.io/embed/83wzkj',
  'https://codesandbox.io.evil.test/embed/83wzkj',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://codesandbox.io/embed/column-layout-3ihtm?fontsize=14&hidenavigation=1&theme=light',
    'https://codesandbox.io/embed/column-layout-3ihtm',
  ],
  [
    'https://codesandbox.io/embed/NkB6R6O2L?module=wRo98&autoresize=1',
    'https://codesandbox.io/embed/NkB6R6O2L?module=wRo98',
  ],
  ['https://codesandbox.io/s/x86xtf', 'https://codesandbox.io/embed/x86xtf'],
  [
    'http://codesandbox.io/embed/column-layout-3ihtm',
    'https://codesandbox.io/embed/column-layout-3ihtm',
  ],
  [
    'https://codesandbox.io/p/sandbox/wizardly-wildflower-nrhln8?file=%2Fsrc%2Findex.js&embed=1&theme=dark',
    'https://codesandbox.io/p/sandbox/wizardly-wildflower-nrhln8?embed=1&file=/src/index.js',
  ],
  [
    'https://codesandbox.io/p/devbox/optimistic-nova-544ck6',
    'https://codesandbox.io/p/devbox/optimistic-nova-544ck6?embed=1',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.codesandbox.io/S/x86xtf/', 'https://codesandbox.io/embed/x86xtf'],
]

describe('codesandbox', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(codesandbox, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(codesandbox.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(codesandbox, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(codesandbox, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(codesandbox, [value, expected], true)
    })
  })
})
