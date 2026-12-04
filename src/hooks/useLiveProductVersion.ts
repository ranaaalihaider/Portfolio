"use client";

import { useEffect, useState } from "react";

let cachedVersion: string | null = null;
let inflight: Promise<string | null> | null = null;

function fetchPptRemoteVersion(): Promise<string | null> {
  if (cachedVersion) return Promise.resolve(cachedVersion);
  if (!inflight) {
    inflight = fetch("/api/releases/ppt-remote", { cache: "no-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.version === "string") {
          cachedVersion = data.version;
          return cachedVersion;
        }
        return null;
      })
      .catch(() => null);
  }
  return inflight;
}

export function useLiveProductVersion(slug: string, fallbackVersion: string): string {
  const [version, setVersion] = useState(
    slug === "ppt-remote-and-mouse" && cachedVersion
      ? cachedVersion
      : fallbackVersion
  );

  useEffect(() => {
    if (slug !== "ppt-remote-and-mouse") return;
    let active = true;
    fetchPptRemoteVersion().then((live) => {
      if (active && live) setVersion(live);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  return version;
}
