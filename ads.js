// Advertising configuration for StudentTools.
//
// Everything is switched off until the site owner supplies a real AdSense
// account. To go live:
//   1. Get an approved AdSense account and your publisher ID (ca-pub-…).
//   2. Create display ad units and paste their slot IDs below.
//   3. Set enabled to true.
// Ads only render after the visitor accepts advertising cookies.
export const ADS = {
  enabled: false,
  client: "ca-pub-0000000000000000",
  slots: {
    "home-top": "0000000000",
    "home-middle": "0000000000",
    "tool-result": "0000000000",
    "article-bottom": "0000000000",
    "tools-index": "0000000000",
  },
};

export function adConfigured(slotId) {
  const slot = ADS.slots[slotId];
  return Boolean(ADS.enabled && ADS.client && slot && !/^0+$/.test(slot));
}