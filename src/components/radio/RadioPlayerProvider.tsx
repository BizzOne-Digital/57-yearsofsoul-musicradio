"use client";

import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { radioConfig } from "@/config/radio";

export type RadioStatus = "idle" | "connecting" | "playing" | "paused" | "error";

export type NowPlaying = {
  artist?: string;
  title?: string;
  song?: string;
  cover?: string;
} | null;

type RadioContextValue = {
  status: RadioStatus;
  isPlaying: boolean;
  volume: number;
  muted: boolean;
  nowPlaying: NowPlaying;
  stationOnline: boolean | null;
  error: string | null;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  retry: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
};

export const RadioContext = createContext<RadioContextValue | null>(null);

const VOLUME_KEY = "soul57-volume";

/**
 * One global <audio> element lives here, inside the root layout, so it
 * survives client-side navigation. Nothing connects to the stream until the
 * listener presses play (browser autoplay rules + no wasted bandwidth).
 */
export function RadioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const metaAbort = useRef<AbortController | null>(null);
  const metaInFlight = useRef(false);

  const [status, setStatus] = useState<RadioStatus>("idle");
  const [volume, setVolumeState] = useState<number>(radioConfig.defaultVolume);
  const [muted, setMuted] = useState(false);
  const [nowPlaying, setNowPlaying] = useState<NowPlaying>(null);
  const [stationOnline, setStationOnline] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Restore saved volume (per-device convenience only)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(VOLUME_KEY);
      if (saved !== null) {
        const v = Number(saved);
        if (!Number.isNaN(v)) setVolumeState(Math.min(1, Math.max(0, v)));
      }
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const clearConnectTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  };

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio();
      a.preload = "none";
      a.volume = volume;
      a.muted = muted;
      a.addEventListener("playing", () => {
        clearConnectTimeout();
        setError(null);
        setStatus("playing");
      });
      a.addEventListener("waiting", () => setStatus((s) => (s === "paused" ? s : "connecting")));
      a.addEventListener("pause", () => setStatus((s) => (s === "error" ? s : "paused")));
      a.addEventListener("error", () => {
        clearConnectTimeout();
        // Only surface errors for an active session (src cleared on pause)
        if (a.getAttribute("src")) {
          setStatus("error");
          setError("We couldn't connect to the live stream. Please try again in a moment.");
        }
      });
      a.addEventListener("stalled", () => setStatus((s) => (s === "playing" ? "connecting" : s)));
      audioRef.current = a;
    }
    return audioRef.current;
  }, [volume, muted]);

  const play = useCallback(() => {
    const a = getAudio();
    setError(null);
    setStatus("connecting");
    // Always reconnect to the live edge instead of resuming stale buffer
    const url = `${radioConfig.streamUrl}${radioConfig.streamUrl.includes("?") ? "&" : "?"}t=${Date.now()}`;
    a.src = url;
    clearConnectTimeout();
    timeoutRef.current = setTimeout(() => {
      if (a.paused || a.readyState < 3) {
        a.pause();
        a.removeAttribute("src");
        a.load();
        setStatus("error");
        setError("The stream is taking too long to respond. Please try again in a moment.");
      }
    }, radioConfig.connectTimeout);
    a.play().catch((e: unknown) => {
      clearConnectTimeout();
      if (e instanceof DOMException && e.name === "NotAllowedError") {
        setStatus("paused");
        return;
      }
      if (e instanceof DOMException && e.name === "AbortError") return;
      setStatus("error");
      setError("Playback could not start. Please try again in a moment.");
    });
  }, [getAudio]);

  const pause = useCallback(() => {
    const a = audioRef.current;
    clearConnectTimeout();
    if (!a) return;
    a.pause();
    // Drop the connection so we don't keep downloading a live stream in the background
    a.removeAttribute("src");
    a.load();
    setStatus("paused");
  }, []);

  const toggle = useCallback(() => {
    if (status === "playing" || status === "connecting") pause();
    else play();
  }, [status, play, pause]);

  const setVolume = useCallback((v: number) => {
    const next = Math.min(1, Math.max(0, v));
    setVolumeState(next);
    if (next > 0) setMuted(false);
    try {
      window.localStorage.setItem(VOLUME_KEY, String(next));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  // Now Playing metadata — fetched only while a listening session is active
  const active = status === "playing" || status === "connecting";
  useEffect(() => {
    if (!active || !radioConfig.metadataUrl) return;
    let cancelled = false;

    const fetchMeta = async () => {
      if (metaInFlight.current || document.hidden) return;
      metaInFlight.current = true;
      metaAbort.current = new AbortController();
      const t = setTimeout(() => metaAbort.current?.abort(), 8000);
      try {
        const res = await fetch(radioConfig.metadataUrl, { signal: metaAbort.current.signal, cache: "no-store" });
        if (!res.ok) throw new Error(String(res.status));
        const json = await res.json();
        const d = json?.data?.[0];
        if (cancelled || !d) return;
        setStationOnline(d.server === "Online" && !d.offline);
        const track = d.track ?? {};
        const artist = typeof track.artist === "string" ? track.artist.trim() : "";
        const title = typeof track.title === "string" ? track.title.trim() : "";
        const song = typeof d.song === "string" ? d.song.trim() : "";
        // Centova returns ".../covers/nocover.png" when a track has no artwork — show our own artwork instead
        const cover =
          typeof track.imageurl === "string" &&
          track.imageurl.startsWith("https://") &&
          !/\/nocover\.(png|jpe?g|gif|webp)$/i.test(track.imageurl)
            ? track.imageurl
            : undefined;
        setNowPlaying(artist || title || song ? { artist, title, song, cover } : null);
      } catch {
        /* keep last known metadata; fall back to station name in UI */
      } finally {
        clearTimeout(t);
        metaInFlight.current = false;
      }
    };

    fetchMeta();
    const id = setInterval(fetchMeta, radioConfig.metadataInterval);
    return () => {
      cancelled = true;
      clearInterval(id);
      metaAbort.current?.abort();
    };
  }, [active]);

  // Media Session (lock screen / hardware keys)
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: nowPlaying?.title || nowPlaying?.song || radioConfig.stationName,
      artist: nowPlaying?.artist || radioConfig.shortName,
      album: "Live Radio",
      artwork: [{ src: nowPlaying?.cover || "/icon.png", sizes: "256x256" }],
    });
    navigator.mediaSession.setActionHandler("play", play);
    navigator.mediaSession.setActionHandler("pause", pause);
    navigator.mediaSession.setActionHandler("stop", pause);
  }, [nowPlaying, play, pause]);

  useEffect(() => () => clearConnectTimeout(), []);

  const value = useMemo<RadioContextValue>(
    () => ({
      status,
      isPlaying: status === "playing",
      volume,
      muted,
      nowPlaying,
      stationOnline,
      error,
      play,
      pause,
      toggle,
      retry: play,
      setVolume,
      toggleMute,
    }),
    [status, volume, muted, nowPlaying, stationOnline, error, play, pause, toggle, setVolume, toggleMute],
  );

  return <RadioContext.Provider value={value}>{children}</RadioContext.Provider>;
}
