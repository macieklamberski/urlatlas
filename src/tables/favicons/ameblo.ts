import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// The image server crops a profile image to a square of the size `cpd` names.
// A blog without a profile image shows the shared `noimage_default.gif`. Its row comes first, since
// the icon row reads every image under `/profile_images/`.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif',
    aliases: ['{scheme}://stat.profile.ameba.jp/profile_images/common/noimage_default.gif{?cpd}'],
  },
  {
    key: 'icon',
    main: '{scheme}://stat.profile.ameba.jp/profile_images{/path*}?cpd=200',
    aliases: ['{scheme}://stat.profile.ameba.jp/profile_images{/path*}{?cpd}'],
  },
])

/** @deprecated Use `ameblo` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const ameblo = defineFaviconUrls('ameblo', favicons)
