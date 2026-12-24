import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'

// A GIF is a file on i.imgflip.com, and so is a meme image, whose page at `/i/{id}` no embed
// frames. Each answers 404 on the other's extension.
const images = urlRows([
  {
    key: 'gif',
    main: '{scheme}://i.imgflip.com/{id}.gif',
  },
  {
    key: 'image',
    main: '{scheme}://i.imgflip.com/{id}.jpg',
    aliases: ['{scheme}://imgflip.com/i/{id}'],
  },
])

const options = {
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const imgflip = defineTable(images, options)
