import { isAnyOf, isString } from 'trousse'
import type { UrlValues } from 'urlmason'
import { defineIconUrls, withIconBuildHooks } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'
import { hosts } from '../pages/microblog.js'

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
  // A blog's feeds and its archive, photos and category pages show the blog's avatar.
  {
    key: 'posts',
    main: '{scheme}://micro.blog/{username}/avatar.jpg',
    isBuildOnly: true,
  },
  {
    key: 'podcast',
    main: '{scheme}://micro.blog/{username}/avatar.jpg',
    isBuildOnly: true,
  },
  {
    key: 'archive',
    main: '{scheme}://micro.blog/{username}/avatar.jpg',
    isBuildOnly: true,
  },
  {
    key: 'photos',
    main: '{scheme}://micro.blog/{username}/avatar.jpg',
    isBuildOnly: true,
  },
  {
    key: 'category',
    main: '{scheme}://micro.blog/{username}/avatar.jpg',
    isBuildOnly: true,
  },
])

// A feed reads a blog on micro.blog as its whole host, whose first label is the user.
const getBlogValues = (values: UrlValues): UrlValues => {
  if (values.username || !isString(values.host)) {
    return values
  }

  const [username, ...domain] = values.host.split('.')

  if (!username || !isAnyOf(domain.join('.'), hosts.tenant)) {
    return values
  }

  return {
    ...values,
    username,
  }
}

export const microblog = withIconBuildHooks(defineIconUrls(icons), {
  values: getBlogValues,
})
