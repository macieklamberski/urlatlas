import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { stackblitz } from './stackblitz.js'

const embedCases: Array<EmbedCase> = [
  ['https://stackblitz.com/edit/angular-ivy-snow?embed=1', 'project', { id: 'angular-ivy-snow' }],
  ['https://stackblitz.com/edit/angular-ivy-snow', 'project', { id: 'angular-ivy-snow' }],
  [
    'https://stackblitz.com/edit/Angular-Ivy-Atksbw?embed=1',
    'project',
    { id: 'Angular-Ivy-Atksbw' },
  ],
  [
    'https://stackblitz.com/edit/vitejs-vite-jfnozz?embed=1&file=index.html',
    'project',
    { id: 'vitejs-vite-jfnozz', file: 'index.html' },
  ],
  [
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&initialpath=/about',
    'project',
    { id: 'angular-ivy-snow', initialpath: '/about' },
  ],
  [
    'https://stackblitz.com/edit/angular-ivy-snow?startScript=build%2Cserve',
    'project',
    { id: 'angular-ivy-snow', startScript: 'build,serve' },
  ],
  ['https://stackblitz.com/run/angular-ivy-snow', 'project', { id: 'angular-ivy-snow' }],
  [
    'https://stackblitz.com/github/okikio/astro-form-data?embed=1',
    'github',
    { owner: 'okikio', repo: 'astro-form-data' },
  ],
  [
    'https://stackblitz.com/github/okikio/astro-form-data',
    'github',
    { owner: 'okikio', repo: 'astro-form-data' },
  ],
  [
    'https://stackblitz.com/github/okikio/astro-form-data/main?embed=1',
    'github',
    { owner: 'okikio', repo: 'astro-form-data', path: ['main'] },
  ],
  [
    'https://stackblitz.com/github/transloadit/uppy/tree/main/examples/react?embed=1&file=src%2FApp.tsx',
    'github',
    {
      owner: 'transloadit',
      repo: 'uppy',
      path: ['tree', 'main', 'examples', 'react'],
      file: 'src/App.tsx',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.stackblitz.com/edit/angular-ivy-snow', 'project', { id: 'angular-ivy-snow' }],
  ['https://stackblitz.com/EDIT/angular-ivy-snow?embed=1', 'project', { id: 'angular-ivy-snow' }],
  [
    'https://stackblitz.com/GITHUB/okikio/astro-form-data?embed=1',
    'github',
    { owner: 'okikio', repo: 'astro-form-data' },
  ],
  ['https://stackblitz.com/edit/angular-ivy-snow/?embed=1', 'project', { id: 'angular-ivy-snow' }],
  [
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&initialPath=/about',
    'project',
    { id: 'angular-ivy-snow', initialpath: '/about' },
  ],
  [
    'https://stackblitz.com/edit/vitejs-vite-v6ih3h?embed=1&amp;file=index.html',
    'project',
    { id: 'vitejs-vite-v6ih3h', file: 'index.html' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://stackblitz.com/',
  'https://stackblitz.com/edit',
  'https://stackblitz.com/run?embed=1',
  'https://stackblitz.com/@trungvose',
  'https://stackblitz.com/edit/angular-ivy-snow.jpg',
  'https://stackblitz.com/edit/favicon.ico?embed=1',
  'https://stackblitz.com/github/transloadit?embed=1',
  'https://stackblitz.com/fork/github/vuejs/core?embed=1',
  'https://developer.stackblitz.com/edit/angular-ivy-snow',
  'https://native-elements.stackblitz.io/',
  'https://stackblitz.com.evil.test/edit/angular-ivy-snow',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&view=preview&utm_source=newsletter',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1',
  ],
  [
    'https://stackblitz.com/edit/angular-ivy-snow?hideExplorer=1',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1',
  ],
  [
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&file=src%2Fmain.ts&view=preview',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&file=src/main.ts',
  ],
  [
    'https://stackblitz.com/run/angular-ivy-snow?embed=1&view=preview',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1',
  ],
  [
    'http://stackblitz.com/edit/angular-ivy-snow?startScript=build%2Cserve',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&startScript=build,serve',
  ],
  [
    'https://stackblitz.com/github/Vibrant-Colors/node-vibrant/tree/main/examples/js/simple?template=node&ctl=1&embed=1&file=src%2Fmain.ts&hideNavigation=1&view=preview',
    'https://stackblitz.com/github/Vibrant-Colors/node-vibrant/tree/main/examples/js/simple?embed=1&file=src/main.ts',
  ],
  [
    'https://stackblitz.com/github/okikio/astro-form-data',
    'https://stackblitz.com/github/okikio/astro-form-data?embed=1',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.stackblitz.com/Run/angular-ivy-snow/?initialPath=/about',
    'https://stackblitz.com/edit/angular-ivy-snow?embed=1&initialpath=/about',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stackblitz.com/edit/vitejs-vite-jfnozz?embed=1&file=index.html',
    'https://stackblitz.com/edit/vitejs-vite-jfnozz',
  ],
  ['https://stackblitz.com/run/angular-ivy-snow', 'https://stackblitz.com/edit/angular-ivy-snow'],
  [
    'https://stackblitz.com/github/okikio/astro-form-data?embed=1',
    'https://stackblitz.com/github/okikio/astro-form-data',
  ],
  [
    'https://stackblitz.com/github/transloadit/uppy/tree/main/examples/react?embed=1&file=src%2FApp.tsx',
    'https://stackblitz.com/github/transloadit/uppy/tree/main/examples/react',
  ],
]

const builtMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://stackblitz.com/github/transloadit/uppy/tree/main/examples/react',
    'https://stackblitz.com/github/transloadit/uppy/tree/main/examples/react?embed=1',
  ],
]

describe('stackblitz', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(stackblitz, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(stackblitz.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(stackblitz, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(stackblitz.getPageUrl(value)).toBe(expected)
  })

  it.each(builtMainUrlCases)('should build %s back from its values', (value, expected) => {
    const read = stackblitz.readUrl(value)

    expect(read && stackblitz.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should build a repository without its path', () => {
    expect(stackblitz.buildUrl('github', { owner: 'transloadit', repo: 'uppy' })).toBe(
      'https://stackblitz.com/github/transloadit/uppy?embed=1',
    )
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(stackblitz, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(stackblitz, [value, expected], true)
    })
  })
})
