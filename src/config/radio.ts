/**
 * Radio configuration — Centova Cast (Asura Hosting), account "yearsofs".
 *
 * Verified 2026-11-26:
 *  - Station page:   https://cast4.asurahosting.com:2199/start/yearsofs/
 *  - HTTPS stream:   https://cast4.my-control-panel.com/proxy/yearsofs/stream
 *                    (audio/mpeg, 128 kbps, Access-Control-Allow-Origin: *)
 *  - Metadata JSON:  https://cast4.asurahosting.com:2199/external/rpc.php?m=streaminfo.get&username=yearsofs
 *                    (CORS enabled, cached ~120s server-side)
 * The raw Shoutcast origin (http://65.109.81.84:7375/stream) is HTTP-only and
 * would be blocked as mixed content on an HTTPS site, so the HTTPS proxy is used.
 */
export const radioConfig = {
  stationName: "57 Years of Soul Music Radio",
  shortName: "Soul 57",
  streamUrl:
    process.env.NEXT_PUBLIC_RADIO_STREAM_URL ||
    "https://cast4.my-control-panel.com/proxy/yearsofs/stream",
  stationUrl:
    process.env.NEXT_PUBLIC_RADIO_STATION_URL ||
    "https://cast4.asurahosting.com:2199/start/yearsofs/",
  metadataUrl:
    process.env.NEXT_PUBLIC_RADIO_METADATA_URL ||
    "https://cast4.asurahosting.com:2199/external/rpc.php?m=streaminfo.get&username=yearsofs",
  /** Metadata refresh interval while playing (ms). */
  metadataInterval: 30_000,
  /** Abandon a connection attempt after this long (ms). */
  connectTimeout: 15_000,
  defaultVolume: 0.8,
} as const;
