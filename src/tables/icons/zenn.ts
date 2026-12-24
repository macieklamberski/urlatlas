import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A user without an avatar gets a letter image under `default-avatars`. A topic without an image
// gets a generic topic.png under /images/, which older profiles took the Zenn logo from too, as
// /Images/ in some feeds. Uploaded icons live under /user-upload/.
const icons = iconRows([
  {
    key: 'image',
    main: '{scheme}://zenn-dev.github.io/default-avatars/{theme}/{file}',
    isPlaceholder: true,
  },
  {
    key: 'image',
    main: '{scheme}://static.zenn.studio/images{/path*}',
    aliases: ['{scheme}://static.zenn.studio/Images{/path*}'],
    isPlaceholder: true,
  },
  { key: 'image', main: '{scheme}://zenn.dev/images{/path*}', isPlaceholder: true },
])

export const zenn = defineIconUrls(icons)
