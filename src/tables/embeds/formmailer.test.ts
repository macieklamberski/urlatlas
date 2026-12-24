import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { formmailer } from './formmailer.js'

const embedCases: Array<EmbedCase> = [
  ['https://ssl.form-mailer.jp/fms/6662b06a268383', 'form', { formId: '6662b06a268383' }],
  ['https://pro.form-mailer.jp/fms/44a9f70e243271', 'form', { formId: '44a9f70e243271' }],
  [
    'https://ssl.form-mailer.jp/fms/00db3f63809293?%E3%82%BF%E3%82%A4%E3%83%88%E3%83%AB[0]=10%E6%9C%88',
    'form',
    { formId: '00db3f63809293', prefill: { 'タイトル[0]': '10月' } },
  ],
  [
    'https://ssl.form-mailer.jp/fms/6662b06a268383?errorScroll=0',
    'form',
    { formId: '6662b06a268383', prefill: { errorScroll: '0' } },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://ssl.form-mailer.jp/FMS/6662b06a268383', 'form', { formId: '6662b06a268383' }],
  ['https://ssl.form-mailer.jp/fms/6662b06a268383/', 'form', { formId: '6662b06a268383' }],
]

const refusedEmbedValues: Array<string> = [
  'https://ssl.form-mailer.jp/fms/',
  'https://ssl.form-mailer.jp/fms/6662b06a268383/extra',
  'https://ssl.form-mailer.jp/notaroute/6662b06a268383',
  'https://pro.form-mailer.jp/formfiles/js/embed.js',
  'https://www.form-mailer.jp/fms/6662b06a268383',
  'https://evil.test/fms/6662b06a268383',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://ssl.form-mailer.jp/fms/6662b06a268383', 'https://ssl.form-mailer.jp/fms/6662b06a268383'],
  [
    'https://pro.form-mailer.jp/fms/44a9f70e243271?name=a#top',
    'https://pro.form-mailer.jp/fms/44a9f70e243271?name=a',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://ssl.form-mailer.jp/FMS/6662b06a268383/',
    'https://ssl.form-mailer.jp/fms/6662b06a268383',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://pro.form-mailer.jp/fms/1a2b3c4d5e6f', 'https://pro.form-mailer.jp/fms/1a2b3c4d5e6f'],
]

describe('formmailer', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(formmailer, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(formmailer.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(formmailer, [value, expected], false)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = formmailer.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && formmailer.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(formmailer, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(formmailer, [value, expected], true)
    })
  })
})
