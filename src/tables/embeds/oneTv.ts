import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// Channel One's player is `www.1tv.ru/embed/{id}:{type}`, and `t` sets where it starts. The type
// picks the id space, so the same number names another item under another type, and a key with no
// type plays nothing. Each legacy route names an id under one type: `newsvideo` the legacy news
// type `1`, `i_newsvideo` `17`, and `i_video` and `promoovideo` the legacy video type `15`. A
// read of a legacy route gives the id alone, so its row is named by a variant for its type, and a
// build with a type writes it, and one without writes type `1` unless it selects another.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.1tv.ru/embed/{id}:{type}{?t}',
  },
  {
    key: 'video',
    variant: 'news',
    main: 'https://www.1tv.ru/embed/{id}:1{?t}',
    aliases: ['https://www.1tv.ru/newsvideo/{id}{?t}'],
  },
  {
    key: 'video',
    variant: 'legacyNews',
    main: 'https://www.1tv.ru/embed/{id}:17{?t}',
    aliases: ['https://www.1tv.ru/i_newsvideo/{id}{?t}'],
  },
  {
    key: 'video',
    variant: 'legacyVideo',
    main: 'https://www.1tv.ru/embed/{id}:15{?t}',
    aliases: ['https://www.1tv.ru/i_video/{id}{?t}', 'https://www.1tv.ru/promoovideo/{id}{?t}'],
  },
])

const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const oneTv = defineEmbedUrls(embeds, embedOptions)
