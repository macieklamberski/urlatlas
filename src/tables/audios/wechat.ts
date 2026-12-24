import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A voice message in an article is an mp3 on res.wx.qq.com under the id the article's markup names.
const audios = urlRows([
  {
    key: 'voice',
    main: '{scheme}://res.wx.qq.com/voice/getvoice?mediaid={mediaId}',
  },
])

const options = {
  isQueryKept: false,
}

export const wechat = defineTable(audios, options)
