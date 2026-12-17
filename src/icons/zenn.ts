import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// Zenn serves its own logo for a missing profile and a generic topic.png for a topic without an
// image, both under /images/, and serves the logo under /Images/ too. Uploaded icons live under
// /user-upload/.
const icons = iconRows([
  {
    key: 'image',
    main: '{scheme}://static.zenn.studio/images{/path*}',
    aliases: ['{scheme}://static.zenn.studio/Images{/path*}'],
    isPlaceholder: true,
  },
  { key: 'image', main: '{scheme}://zenn.dev/images{/path*}', isPlaceholder: true },
])

export const zenn = defineIconUrls(icons)
