import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { observable } from './observable.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://observablehq.com/embed/@d3/sortable-bar-chart?cell=chart',
    'notebook',
    { owner: 'd3', notebook: 'sortable-bar-chart', cell: 'chart' },
  ],
  [
    'https://observablehq.com/embed/@jakecoppinger/25t-1151-tfnsw-cbd-pedestrian-times-review-2017-11-24?cells=data1',
    'notebook',
    {
      owner: 'jakecoppinger',
      notebook: '25t-1151-tfnsw-cbd-pedestrian-times-review-2017-11-24',
      cells: 'data1',
    },
  ],
  [
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map',
    'notebook',
    { owner: 'neocartocnrs', notebook: 'borders', version: '406', cells: 'viewof val,map' },
  ],
  [
    'https://observablehq.com/embed/@duckdb-projects/public-cloud-provider-ip-ranges@latest?cells=Overall',
    'notebook',
    {
      owner: 'duckdb-projects',
      notebook: 'public-cloud-provider-ip-ranges',
      version: 'latest',
      cells: 'Overall',
    },
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart',
    'notebook',
    { id: '9ef3034e9ee8b8c1', cells: 'chart' },
  ],
  [
    'https://observablehq.com/embed/4e1ffd6d2df015f9@latest?cell=*',
    'notebook',
    { id: '4e1ffd6d2df015f9', version: 'latest', cell: '*' },
  ],
  [
    'https://observablehq.com/@d3/sortable-bar-chart',
    'notebook',
    { owner: 'd3', notebook: 'sortable-bar-chart' },
  ],
  ['https://observablehq.com/d/9ef3034e9ee8b8c1', 'notebook', { id: '9ef3034e9ee8b8c1' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.observablehq.com/embed/9ef3034e9ee8b8c1', 'notebook', { id: '9ef3034e9ee8b8c1' }],
  ['https://observablehq.com/embed/9ef3034e9ee8b8c1/', 'notebook', { id: '9ef3034e9ee8b8c1' }],
]

const refusedEmbedValues: Array<string> = [
  'https://observablehq.com/embed/@neocartocnrs',
  'https://observablehq.com/embed/jakecoppinger/tfnsw',
  'https://observablehq.com/embed/d/abc123?cells=map',
  'https://observablehq.com/embed/x@y/borders?cells=map',
  'https://observablehq.com/embed/x3ac7dfcbdcb1dd2a@248?cells=map,css',
  'https://observablehq.com/embed/3ac7%3fdcbdcb1dd2a',
  'https://observablehq.com.evil.test/embed/@neocartocnrs/borders?cells=map',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map&utm_source=feed',
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=viewof%20val,map',
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart&fbclid=IwAR0abc',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1?cells=chart',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.observablehq.com/embed/9ef3034e9ee8b8c1',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1',
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1/',
    'https://observablehq.com/embed/9ef3034e9ee8b8c1',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://observablehq.com/embed/@neocartocnrs/borders@406?cells=map',
    'https://observablehq.com/@neocartocnrs/borders',
  ],
  [
    'https://observablehq.com/embed/9ef3034e9ee8b8c1',
    'https://observablehq.com/d/9ef3034e9ee8b8c1',
  ],
]

describe('observable', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(observable, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(observable.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(observable, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(observable.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(observable, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(observable, [value, expected], true)
    })
  })
})
