import type { EmbedHintUrls } from '../../types.js'

export const mixcloudHintUrls: EmbedHintUrls = {
  // The widget switches autoplay off on a mobile user agent. The www url redirects, so an iframe
  // allow="autoplay" has to grant any origin or the widget sits at 00:00.
  autoplayParams: { autoplay: '1' },
}
