import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { yandexMaps } from './yandexMaps.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://yandex.ru/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
    'map',
    { id: 'e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde' },
  ],
  [
    'https://yandex.com/map-widget/v1/?um=constructor%3A56f6b30938b701761416476fec0fe35e1bbe8a78cf22463ba3977ec6c75398f4&source=constructor',
    'map',
    {
      scheme: 'https',
      host: 'yandex.com',
      id: '56f6b30938b701761416476fec0fe35e1bbe8a78cf22463ba3977ec6c75398f4',
    },
  ],
  [
    'https://yandex.by/map-widget/v1/?from=mapframe&ll=27.562149%2C53.939212&mode=usermaps&source=mapframe&um=constructor%3A0242b1593be31838cd4117b8071e0f6d04082335598e31436a84d2e2a02ddd17&utm_source=mapframe&z=16',
    'map',
    {
      scheme: 'https',
      host: 'yandex.by',
      id: '0242b1593be31838cd4117b8071e0f6d04082335598e31436a84d2e2a02ddd17',
      source: 'mapframe',
      ll: '27.562149,53.939212',
      z: '16',
    },
  ],
  [
    'https://yandex.ru/map-widget/v1/?lang=ru_RU&scroll=true&um=constructor%3Acdaf1d35825766e91a2eecbac1476a02c410ff570830efd17ecaffeb5effbfb9',
    'map',
    {
      id: 'cdaf1d35825766e91a2eecbac1476a02c410ff570830efd17ecaffeb5effbfb9',
      lang: 'ru_RU',
    },
  ],
  [
    'https://yandex.com.tr/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
    'map',
    {
      scheme: 'https',
      host: 'yandex.com.tr',
      id: 'e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
    },
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A669755b2ef0f5d7045582d539cdbb5a036d042af257453807f832e99a561f2f6&width=1280&height=720&lang=ru_RU&scroll=true',
    'map',
    {
      id: '669755b2ef0f5d7045582d539cdbb5a036d042af257453807f832e99a561f2f6',
      lang: 'ru_RU',
    },
  ],
  ['https://yandex.ru/map-widget/v1/-/CCUnYRDQkD', 'shortLink', { code: 'CCUnYRDQkD' }],
  [
    'https://yandex.by/map-widget/v1/-/CCUmMWx~KA',
    'shortLink',
    { scheme: 'https', host: 'yandex.by', code: 'CCUmMWx~KA' },
  ],
  ['https://yandex.ru/maps/-/CCUnYRDQkD', 'shortLink', { code: 'CCUnYRDQkD' }],
  ['https://api-maps.yandex.ru/frame/v1/-/CVXW56JA', 'shortLink', { code: 'CVXW56JA' }],
  [
    'https://yandex.com/map-widget/v1/?ll=37.612000%2C55.752000&z=13&l=map',
    'view',
    { scheme: 'https', host: 'yandex.com', ll: '37.612000,55.752000', z: '13', l: 'map' },
  ],
  [
    'https://yandex.ru/map-widget/v1/?ll=30.326905%2C59.940084&mode=search&oid=1184371713&ol=biz&z=16',
    'view',
    {
      scheme: 'https',
      host: 'yandex.ru',
      ll: '30.326905,59.940084',
      mode: 'search',
      oid: '1184371713',
      ol: 'biz',
      z: '16',
    },
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=KuFkL5um1Q8O6zD79_lWgD7kyj2EPZeQ&width=100%&height=400&lang=ru_RU&sourceType=constructor&scroll=true',
    'map',
    { id: 'KuFkL5um1Q8O6zD79_lWgD7kyj2EPZeQ', lang: 'ru_RU' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://yandex.ru/MAP-WIDGET/V1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
    'map',
    { id: 'e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde' },
  ],
  [
    'https://www.yandex.com/map-widget/v1?um=constructor%3A56f6b30938b701761416476fec0fe35e1bbe8a78cf22463ba3977ec6c75398f4',
    'map',
    {
      scheme: 'https',
      host: 'yandex.com',
      id: '56f6b30938b701761416476fec0fe35e1bbe8a78cf22463ba3977ec6c75398f4',
    },
  ],
  ['https://yandex.ru/MAP-WIDGET/V1/-/CCUnYRDQkD/', 'shortLink', { code: 'CCUnYRDQkD' }],
  [
    'https://yandex.com/map-widget/v1/?ll=37.612000%2C55.752000&#038;z=13&#038;l=map',
    'view',
    { scheme: 'https', host: 'yandex.com', ll: '37.612000,55.752000', z: '13', l: 'map' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://yandex.ru/map-widget/v1/?um=mymaps%3AqEHy4cZYI-R3HiM5ZochZj1G-VHYfrts',
  'https://yandex.ru/map-widget/v1/?um=mymaps%3Aconstructor%3AqEHy4cZYI-R3HiM5ZochZj1G-VHYfrts',
  'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=mymaps%3AqEHy4cZYI-R3HiM5ZochZj1G-VHYfrts&lang=ru_RU',
  'https://api-maps.yandex.ru/services/constructor/1.0/js/?width=600&height=450',
  'https://yandex.ru/map-widget/v1/?z=13&l=map',
  'https://yandex.ru/map-widget/v1/-/',
  'https://yandex.ru/map-widget/v1/-/CHA0YA-W/extra',
  'https://yandex.ru/x/map-widget/v1/-/CHA0YA-W',
  'https://yandex.ru/x/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
  'https://maps.yandex.ru/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
  'https://evil.test/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
  'https://evil.test/services/constructor/1.0/js/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
  'https://evil.test/services/constructor/1.0/js/?sid=XrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD&width=600&height=450&api-maps.yandex.ru/services/constructor/',
  'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://yandex.ru/map-widget/v1/?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
    'https://yandex.ru/map-widget/v1/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
  ],
  [
    'https://yandex.by/map-widget/v1/?from=mapframe&ll=27.562149%2C53.939212&mode=usermaps&source=mapframe&um=constructor%3A0242b1593be31838cd4117b8071e0f6d04082335598e31436a84d2e2a02ddd17&utm_source=mapframe&z=16',
    'https://yandex.by/map-widget/v1/?um=constructor:0242b1593be31838cd4117b8071e0f6d04082335598e31436a84d2e2a02ddd17&source=constructor&ll=27.562149,53.939212&z=16',
  ],
  [
    'https://yandex.ru/map-widget/v1/?lang=ru_RU&scroll=true&um=constructor%3Acdaf1d35825766e91a2eecbac1476a02c410ff570830efd17ecaffeb5effbfb9',
    'https://yandex.ru/map-widget/v1/?um=constructor:cdaf1d35825766e91a2eecbac1476a02c410ff570830efd17ecaffeb5effbfb9&source=constructor&lang=ru_RU',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A669755b2ef0f5d7045582d539cdbb5a036d042af257453807f832e99a561f2f6&width=1280&height=720&lang=ru_RU&scroll=true',
    'https://yandex.ru/map-widget/v1/?um=constructor:669755b2ef0f5d7045582d539cdbb5a036d042af257453807f832e99a561f2f6&source=constructor&lang=ru_RU',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor:ddca94115ee827d1f17a37eef3b95c46025b7747fb74c35ca4165b13f365c9b0&width=500&height=400',
    'https://yandex.ru/map-widget/v1/?um=constructor:ddca94115ee827d1f17a37eef3b95c46025b7747fb74c35ca4165b13f365c9b0&source=constructor',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=XrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD',
    'https://yandex.ru/map-widget/v1/?um=constructor:XrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD&source=constructor',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=omUAJBOvuV6_W7wN2pfyzwWVFfVY_688&width=500&height=450',
    'https://yandex.ru/map-widget/v1/?um=constructor:omUAJBOvuV6_W7wN2pfyzwWVFfVY_688&source=constructor',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=XrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD&um=constructor%3A0bdc5302cc22f4161a42bca393a443877882d9635d96fa30ee7dc6617ef95c10&width=700&height=450&lang=ru_RU&scroll=true',
    'https://yandex.ru/map-widget/v1/?um=constructor:0bdc5302cc22f4161a42bca393a443877882d9635d96fa30ee7dc6617ef95c10&source=constructor&lang=ru_RU',
  ],
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/js/?sid=..%2FXrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD&width=500&height=400',
    'https://yandex.ru/map-widget/v1/?um=constructor:../XrE3bAUZf88xO0B6nFH3wQbCoNJFhYBD&source=constructor',
  ],
  ['https://yandex.ru/maps/-/CCUnYRDQkD', 'https://yandex.ru/map-widget/v1/-/CCUnYRDQkD'],
  ['https://api-maps.yandex.ru/frame/v1/-/CVXW56JA', 'https://yandex.ru/map-widget/v1/-/CVXW56JA'],
  [
    'https://yandex.com/map-widget/v1/?ll=37.612000%2C55.752000&z=13&l=map&utm_source=feed',
    'https://yandex.com/map-widget/v1/?ll=37.612000,55.752000&z=13&l=map',
  ],
  [
    'https://yandex.ru/map-widget/v1/?ll=30.326905%2C59.940084&mode=search&oid=1184371713&ol=biz&z=16',
    'https://yandex.ru/map-widget/v1/?ll=30.326905,59.940084&z=16&mode=search&oid=1184371713&ol=biz',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.yandex.ru/MAP-WIDGET/V1?um=constructor%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
    'https://yandex.ru/map-widget/v1/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
  ],
  [
    'https://yandex.ru/map-widget/v1/?um=CONSTRUCTOR%3Ae4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
    'https://yandex.ru/map-widget/v1/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&source=constructor',
  ],
  ['https://yandex.by/MAPS/-/CCUmMWx~KA/', 'https://yandex.by/map-widget/v1/-/CCUmMWx~KA'],
  [
    'https://yandex.com/map-widget/v1/?ll=37.612000%2C55.752000&#038;z=13&#038;l=map',
    'https://yandex.com/map-widget/v1/?ll=37.612000,55.752000&z=13&l=map',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://yandex.ru/map-widget/v1/-/CCUkFXq4LD', 'https://yandex.ru/maps/-/CCUkFXq4LD'],
  ['https://yandex.com.tr/map-widget/v1/-/CCUkFXq4LD', 'https://yandex.com.tr/maps/-/CCUkFXq4LD'],
]

describe('yandexMaps', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(yandexMaps, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(yandexMaps.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(yandexMaps, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(yandexMaps.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(yandexMaps, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(yandexMaps, [value, expected], true)
    })
  })
})
