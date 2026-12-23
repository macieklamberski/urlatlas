import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A blog without an avatar is redirected to `blank_avatar.png`, through Gravatar to a wp.com copy.
const icons = iconRows([
  {
    key: 'blog',
    main: '{scheme}://micro.blog/images/blank_avatar.png',
    aliases: [
      '{scheme}://i0.wp.com/micro.blog/images/blank_avatar.png{?ssl}',
      '{scheme}://i1.wp.com/micro.blog/images/blank_avatar.png{?ssl}',
      '{scheme}://i2.wp.com/micro.blog/images/blank_avatar.png{?ssl}',
      '{scheme}://i3.wp.com/micro.blog/images/blank_avatar.png{?ssl}',
    ],
    isPlaceholder: true,
  },
  { key: 'blog', main: '{scheme}://micro.blog/{username}/avatar.jpg' },
])

export const microblog = defineIconUrls(icons)
