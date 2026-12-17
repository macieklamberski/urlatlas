import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The image server crops a profile image to a square of the size `cpd` names.
// A blog without a profile image shows the shared `noimage_default.gif`. Its row comes first, since
// the icon row reads every image under `/profile_images/`.
const icons = iconRows([
  {
    key: 'blog',
    main: '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif',
    aliases: ['{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif{?cpd}'],
    isPlaceholder: true,
  },
  {
    key: 'blog',
    main: '{scheme}://stat.profile.ameba.jp/profile_images{/path*}?cpd=200',
    aliases: ['{scheme}://stat.profile.ameba.jp/profile_images{/path*}{?cpd}'],
  },
])

export const ameblo = defineIconUrls(icons)
