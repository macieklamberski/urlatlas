import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googleforms } from './googleforms.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true',
    'form',
    { id: '1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg' },
  ],
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSeRQfoqlU89dTkXX6r8aprQ9GMrwI3T6JQ7Rw1oFmpNOnV88Q/viewform?usp=sharing&ouid=104067553983310287128',
    'form',
    {
      id: '1FAIpQLSeRQfoqlU89dTkXX6r8aprQ9GMrwI3T6JQ7Rw1oFmpNOnV88Q',
      query: { usp: 'sharing', ouid: '104067553983310287128' },
    },
  ],
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?usp=pp_url&entry.553414390=SMA+Negeri+1&hl=en',
    'form',
    {
      id: '1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg',
      query: { usp: 'pp_url', 'entry.553414390': 'SMA Negeri 1', hl: 'en' },
    },
  ],
  [
    'https://docs.google.com/forms/u/0/d/e/1FAIpQLSc9Bh47TQpW0PDuM-5NcoQjgDp_T2wV8xrX7SsXTLGMQwUdqA/viewform?embedded=true',
    'form',
    {
      account: '0',
      id: '1FAIpQLSc9Bh47TQpW0PDuM-5NcoQjgDp_T2wV8xrX7SsXTLGMQwUdqA',
      embedded: 'true',
    },
  ],
  [
    'https://docs.google.com/a/ncps-k12.org/forms/d/e/1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ/viewform?embedded=true',
    'form',
    {
      workspace: 'ncps-k12.org',
      id: '1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ',
      embedded: 'true',
    },
  ],
  [
    'https://docs.google.com/a/ncps-k12.org/forms/u/1/d/e/1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ/viewform',
    'form',
    {
      workspace: 'ncps-k12.org',
      account: '1',
      id: '1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ',
    },
  ],
  [
    'https://docs.google.com/forms/d/10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0/viewform?embedded=true',
    'file',
    { id: '10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0' },
  ],
  [
    'https://docs.google.com/a/ncps-k12.org/forms/d/10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0/viewform',
    'file',
    { workspace: 'ncps-k12.org', id: '10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0' },
  ],
  [
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ',
    'formkey',
    { formkey: 'dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ' },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheet/embeddedform?formkey=dGhYWk02Sy1qd1NZZ2ZmUFYwSWx5OHc6MQ',
    'formkey',
    { workspace: 'example.com', formkey: 'dGhYWk02Sy1qd1NZZ2ZmUFYwSWx5OHc6MQ' },
  ],
  [
    'https://spreadsheets.google.com/embeddedform?formkey=dG5jdFZvNm5PbmhPZ0VUS0x0c1BiRWc6MQ',
    'formkey',
    { formkey: 'dG5jdFZvNm5PbmhPZ0VUS0x0c1BiRWc6MQ' },
  ],
  [
    'https://spreadsheets.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ',
    'formkey',
    { formkey: 'dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ' },
  ],
  [
    'https://spreadsheets0.google.com/embeddedform?formkey=dC1ic1Fvb2hnM2ZzQlJaRUVuWHEwYmc6MQ',
    'formkey',
    { formkey: 'dC1ic1Fvb2hnM2ZzQlJaRUVuWHEwYmc6MQ' },
  ],
  [
    'https://spreadsheets1.google.com/embeddedform?formkey=dHFJY1B1SDJQUVc0Sk9UNTRjZ3ZhOVE6MQ',
    'formkey',
    { formkey: 'dHFJY1B1SDJQUVc0Sk9UNTRjZ3ZhOVE6MQ' },
  ],
  [
    'https://spreadsheets.google.com/a/example.com/embeddedform?formkey=dEk2dHVOVUxYbmwySDBKb1pTSUsyNnc6MQ',
    'formkey',
    { workspace: 'example.com', formkey: 'dEk2dHVOVUxYbmwySDBKb1pTSUsyNnc6MQ' },
  ],
  [
    'https://spreadsheets.google.com/a/example.com/spreadsheet/embeddedform?formkey=dFYwbThueUNQS2NFT1AwdnA0bzBXRHc6MQ',
    'formkey',
    { workspace: 'example.com', formkey: 'dFYwbThueUNQS2NFT1AwdnA0bzBXRHc6MQ' },
  ],
  [
    'https://docs.google.com/spreadsheet/viewform?formkey=dDBEX1hzeTZUV2JUOE9MM2N5Y0xNb1E6MA',
    'formkey',
    { formkey: 'dDBEX1hzeTZUV2JUOE9MM2N5Y0xNb1E6MA' },
  ],
  [
    'https://spreadsheets.google.com/viewform?formkey=dGlyVW9lN3B1X1MteUV0YWZCdmVTQkE6MQ',
    'formkey',
    { formkey: 'dGlyVW9lN3B1X1MteUV0YWZCdmVTQkE6MQ' },
  ],
  [
    'https://docs.google.com/spreadsheet/embeddedform?key=tVbAMXkoWNMr3bi1xrq9iUg',
    'sheetkey',
    { sheetkey: 'tVbAMXkoWNMr3bi1xrq9iUg' },
  ],
  [
    'http://spreadsheets.google.com/embeddedform?key=tVbAMXkoWNMr3bi1xrq9iUg',
    'sheetkey',
    { sheetkey: 'tVbAMXkoWNMr3bi1xrq9iUg' },
  ],
  [
    'https://docs.google.com/spreadsheet/viewform?key=tVbAMXkoWNMr3bi1xrq9iUg',
    'sheetkey',
    { sheetkey: 'tVbAMXkoWNMr3bi1xrq9iUg' },
  ],
  [
    'https://spreadsheets.google.com/viewform?key=tVbAMXkoWNMr3bi1xrq9iUg',
    'sheetkey',
    { sheetkey: 'tVbAMXkoWNMr3bi1xrq9iUg' },
  ],
  ['https://forms.gle/3mfiVWiFzt6E1hhx6', 'share', { code: '3mfiVWiFzt6E1hhx6' }],
]

const refusedEmbedValues: Array<string> = [
  'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/notaroute',
  'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform/extra',
  'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform/',
  'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/VIEWFORM',
  'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/embed',
  'https://docs.google.com/x/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform',
  'https://docs.google.com/notaform/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform',
  'https://docs.google.com/forms/x/e/1FAIpQLSc2TjIaI6kPtQDHE7/viewform',
  'https://docs.google.com/spreadsheet/embeddedform',
  'https://spreadsheets.google.com/embeddedform',
  'https://spreadsheets.google.com/pub?key=pHTrQsufqUNW-oAmOJdh6Lw',
  'https://forms.gle/3mfiVWiFzt6E1hhx6/extra',
  'https://forms.gle/',
  'https://evil.test/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform',
  'https://evil.test/3mfiVWiFzt6E1hhx6',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSeRQfoqlU89dTkXX6r8aprQ9GMrwI3T6JQ7Rw1oFmpNOnV88Q/viewform?usp=sharing&ouid=104067553983310287128',
    'https://docs.google.com/forms/d/e/1FAIpQLSeRQfoqlU89dTkXX6r8aprQ9GMrwI3T6JQ7Rw1oFmpNOnV88Q/viewform?embedded=true&usp=sharing&ouid=104067553983310287128',
  ],
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?usp=pp_url&entry.553414390=SMA+Negeri+1&hl=en',
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true&usp=pp_url&entry.553414390=SMA%20Negeri%201&hl=en',
  ],
  [
    'https://docs.google.com/forms/u/0/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true&entry.553414390=SMA+Negeri+1',
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true&entry.553414390=SMA%20Negeri%201',
  ],
  [
    'https://docs.google.com/forms/u/0/d/e/1FAIpQLSc9Bh47TQpW0PDuM-5NcoQjgDp_T2wV8xrX7SsXTLGMQwUdqA/viewform?embedded=true',
    'https://docs.google.com/forms/d/e/1FAIpQLSc9Bh47TQpW0PDuM-5NcoQjgDp_T2wV8xrX7SsXTLGMQwUdqA/viewform?embedded=true',
  ],
  [
    'https://docs.google.com/a/ncps-k12.org/forms/d/e/1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ/viewform?embedded=true',
    'https://docs.google.com/forms/d/e/1FAIpQLScUhhDYrYWJvD3byNVXHufauKYWXEeBp6U29PVGoSElSXBLrQ/viewform?embedded=true',
  ],
  [
    'http://docs.google.com/forms/d/1fmi1Jzlo6RpnTuqx-6xlft9pdFvUvY8f1cdjkhESnEI/viewform?embedded=true&usp=drive_web',
    'https://docs.google.com/forms/d/1fmi1Jzlo6RpnTuqx-6xlft9pdFvUvY8f1cdjkhESnEI/viewform?embedded=true&usp=drive_web',
  ],
  [
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ&hl=fr#gid=0',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ&hl=fr',
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheet/embeddedform?formkey=dGhYWk02Sy1qd1NZZ2ZmUFYwSWx5OHc6MQ',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dGhYWk02Sy1qd1NZZ2ZmUFYwSWx5OHc6MQ',
  ],
  [
    'http://spreadsheets.google.com/embeddedform?formkey=dG5jdFZvNm5PbmhPZ0VUS0x0c1BiRWc6MQ',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dG5jdFZvNm5PbmhPZ0VUS0x0c1BiRWc6MQ',
  ],
  [
    'https://spreadsheets.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dFRJbnFZTndNUEtrQUpxQjJyd3VrOWc6MQ',
  ],
  [
    'https://spreadsheets0.google.com/embeddedform?formkey=dC1ic1Fvb2hnM2ZzQlJaRUVuWHEwYmc6MQ',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dC1ic1Fvb2hnM2ZzQlJaRUVuWHEwYmc6MQ',
  ],
  [
    'https://spreadsheets.google.com/a/example.com/embeddedform?formkey=dEk2dHVOVUxYbmwySDBKb1pTSUsyNnc6MQ',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dEk2dHVOVUxYbmwySDBKb1pTSUsyNnc6MQ',
  ],
  [
    'https://docs.google.com/spreadsheet/viewform?formkey=dEJoZHcxcF9YOUxNZ3RINnhTbDJjNWc6MQ#gid=0',
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dEJoZHcxcF9YOUxNZ3RINnhTbDJjNWc6MQ',
  ],
  [
    'http://spreadsheets.google.com/embeddedform?key=pQvlWYJOXnNwraoxh0WXweg&hl=ja',
    'https://docs.google.com/spreadsheet/embeddedform?key=pQvlWYJOXnNwraoxh0WXweg&hl=ja',
  ],
  [
    'http://docs.google.com/spreadsheet/embeddedform?bc=transparent&f=georgia&hl=en&key=0An42XXIurCZfdFZIX25GWGpOV0dSOHpiQ1VJLTBjTmc&pli=1',
    'https://docs.google.com/spreadsheet/embeddedform?key=0An42XXIurCZfdFZIX25GWGpOV0dSOHpiQ1VJLTBjTmc&bc=transparent&f=georgia&hl=en&pli=1',
  ],
  ['https://forms.gle/3mfiVWiFzt6E1hhx6', 'https://forms.gle/3mfiVWiFzt6E1hhx6'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true',
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform',
  ],
  [
    'https://docs.google.com/forms/d/10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0/viewform?embedded=true',
    'https://docs.google.com/forms/d/10N9xJBPqhfOlC7OQN-6NXRoI0CXJpZxjkwQ_YF0H4m0/viewform',
  ],
  [
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?embedded=true&entry.553414390=SMA+Negeri+1',
    'https://docs.google.com/forms/d/e/1FAIpQLSc2TjIaI6kPtQDHE7_KCXChPePHjJMdQosR52U1SdPWM_v4eg/viewform?entry.553414390=SMA%20Negeri%201',
  ],
  [
    'https://docs.google.com/spreadsheet/embeddedform?formkey=dDBEX1hzeTZUV2JUOE9MM2N5Y0xNb1E6MA',
    'https://docs.google.com/spreadsheet/viewform?formkey=dDBEX1hzeTZUV2JUOE9MM2N5Y0xNb1E6MA',
  ],
  [
    'http://spreadsheets.google.com/embeddedform?key=pQvlWYJOXnNwraoxh0WXweg&hl=ja',
    'https://docs.google.com/spreadsheet/viewform?key=pQvlWYJOXnNwraoxh0WXweg&hl=ja',
  ],
  ['https://forms.gle/3mfiVWiFzt6E1hhx6', 'https://forms.gle/3mfiVWiFzt6E1hhx6'],
]

describe('googleforms', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(googleforms, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googleforms.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googleforms, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googleforms.getPageUrl(value)).toBe(expected)
  })
})
