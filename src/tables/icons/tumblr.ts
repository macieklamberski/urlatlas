import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A blog without an avatar is redirected to one of the shape images under `default_avatar`.
const icons = iconRows([
  {
    key: 'blog',
    main: '{scheme}://assets.tumblr.com/images/default_avatar/{file}',
    isPlaceholder: true,
  },
  { key: 'blog', main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512' },
  // A blog's tag pages show the blog's avatar.
  {
    key: 'tag',
    main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512',
    isBuildOnly: true,
  },
  // The owner's feeds show the owner's image.
  { key: 'posts', main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512', isBuildOnly: true },
  {
    key: 'theme-posts',
    main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512',
    isBuildOnly: true,
  },
  {
    key: 'podcast',
    main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512',
    isBuildOnly: true,
  },
])

export const tumblr = defineIconUrls(icons)
