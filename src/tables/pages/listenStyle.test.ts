import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { listenStyle } from './listenStyle.js'

const pageCases: Array<PageCase> = [
  ['https://listen.style/p/1minute', 'show', { show: '1minute' }],
  ['https://listen.style/p/1minute/vz7xqqbw', 'show', { show: '1minute' }],
  ['https://rss.listen.style/p/1minute/rss', 'show', { show: '1minute' }],
  ['https://listen.style/p/gochiso_3/rss/hosted', 'show', { show: 'gochiso_3' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://listen.style/p/1minute/vz7xqqbw', 'https://listen.style/p/1minute'],
  ['https://listen.style/p/1MINUTE', 'https://listen.style/p/1minute'],
  ['https://rss.listen.style/p/1minute/rss', 'https://listen.style/p/1minute'],
  ['https://listen.style/p/gochiso_3/rss/hosted', 'https://listen.style/p/gochiso_3'],
]

describe('listenStyle', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(listenStyle, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(listenStyle.getMainUrl(value)).toBe(expected)
  })
})
