import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { formmailer } from './formmailer.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
  ['https://ssl.form-mailer.jp/FMS/6662b06a268383', 'form', { formId: '6662b06a268383' }],
  ['https://ssl.form-mailer.jp/fms/6662b06a268383/', 'form', { formId: '6662b06a268383' }],
]

const refusedPlayerValues: Array<string> = [
  'https://ssl.form-mailer.jp/fms/',
  'https://ssl.form-mailer.jp/fms/6662b06a268383/extra',
  'https://ssl.form-mailer.jp/notaroute/6662b06a268383',
  'https://pro.form-mailer.jp/formfiles/js/embed.js',
  'https://www.form-mailer.jp/fms/6662b06a268383',
  'https://evil.test/fms/6662b06a268383',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://ssl.form-mailer.jp/fms/6662b06a268383', 'https://ssl.form-mailer.jp/fms/6662b06a268383'],
  [
    'https://pro.form-mailer.jp/fms/44a9f70e243271?name=a#top',
    'https://pro.form-mailer.jp/fms/44a9f70e243271?name=a',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://ssl.form-mailer.jp/FMS/6662b06a268383/',
    'https://ssl.form-mailer.jp/fms/6662b06a268383',
  ],
]

describe('formmailer', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(formmailer, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(formmailer.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(formmailer, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(formmailer, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(formmailer, [value, expected], true)
    })
  })
})
