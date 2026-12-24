import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A header image is named for an `h` type, as `o11520864h_`, and a profile image for a `p` type.
const headerlessRegex = /^(?!o\d+h_).+$/

// The image server crops a profile image to a square of the size `cpd` names.
// A blog without a profile image shows the shared `noimage_m.gif`, at 40 pixels `noimage_m_40.gif`,
// and older pages `noimage_default.gif`. Its row comes first, since the icon row reads every image
// under `/profile_images/`.
const icons = iconRows([
  {
    key: 'blog',
    main: '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif',
    aliases: [
      '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif{?cpd}',
      '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_m.gif{?cpd}',
      '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_m_40.gif{?cpd}',
    ],
    isPlaceholder: true,
  },
  {
    key: 'blog',
    main: '{scheme}://stat.profile.ameba.jp/profile_images{/path*}/{file}?cpd=200',
    aliases: ['{scheme}://stat.profile.ameba.jp/profile_images{/path*}/{file}{?cpd}'],
  },
])

export const ameblo = defineIconUrls(icons, { checks: { file: headerlessRegex } })
