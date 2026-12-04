import { NextResponse } from "next/server";

export const revalidate = 300; // 5-minute edge cache

const OWNER = "ranaaalihaider";
const REPO = "PPT-Mouse-Controller-APK-and-Exe-Files-";

interface ReleaseAsset {
  filename: string;
  size: string;
  url: string;
}

interface ResolvedRelease {
  version: string;
  androidVersion: string;
  windowsVersion: string;
  releaseDate: string;
  releasePageUrl: string;
  notes: string[] | null;
  android: ReleaseAsset | null;
  windowsInstaller: ReleaseAsset | null;
  windowsPortable: ReleaseAsset | null;
  source: "github-api" | "github-html";
}

function formatBytes(bytes: number): string {
  if (!bytes || isNaN(bytes)) return "";
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
}

function formatDate(iso?: string): string {
  if (!iso) return "Latest Release";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "Latest Release";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function parseBullets(body?: string): string[] | null {
  if (!body) return null;
  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) => l.replace(/^[-*•]\s+/, "").replace(/\*\*/g, ""));
  return lines.length ? lines.slice(0, 6) : null;
}

interface GitHubApiRelease {
  tag_name?: string;
  draft?: boolean;
  prerelease?: boolean;
  published_at?: string;
  html_url?: string;
  body?: string;
  assets?: Array<{
    name?: string;
    size?: number;
    browser_download_url?: string;
  }>;
}

async function resolveFromGitHubApi(): Promise<ResolvedRelease | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "alihaider-portfolio-release-sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=8`,
    { headers, next: { revalidate: 300 } }
  );

  if (!res.ok) return null;
  const list = (await res.json()) as GitHubApiRelease[];
  const published = list.filter((r) => !r.draft && !r.prerelease && r.tag_name);
  if (!published.length) return null;

  const latest = published[0];
  let android: ReleaseAsset | null = null;
  let androidVersion = latest.tag_name!;
  let windowsInstaller: ReleaseAsset | null = null;
  let windowsPortable: ReleaseAsset | null = null;
  let windowsVersion = latest.tag_name!;

  for (const rel of published) {
    const assets = rel.assets || [];
    if (!android) {
      const apk = assets.find((a) => /\.apk$/i.test(a.name || ""));
      if (apk?.name && apk.browser_download_url) {
        android = {
          filename: apk.name,
          size: formatBytes(apk.size || 0),
          url: apk.browser_download_url,
        };
        androidVersion = rel.tag_name!;
      }
    }

    if (!windowsInstaller || !windowsPortable) {
      const exes = assets.filter((a) => /\.exe$/i.test(a.name || ""));
      if (exes.length) {
        const inst =
          exes.find((a) => /(setup|installer)/i.test(a.name || "")) || exes[0];
        const port = exes.find((a) => a !== inst) || inst;
        if (!windowsInstaller && inst?.name && inst.browser_download_url) {
          windowsInstaller = {
            filename: inst.name,
            size: formatBytes(inst.size || 0),
            url: inst.browser_download_url,
          };
          windowsVersion = rel.tag_name!;
        }
        if (!windowsPortable && port?.name && port.browser_download_url) {
          windowsPortable = {
            filename: port.name,
            size: formatBytes(port.size || 0),
            url: port.browser_download_url,
          };
        }
      }
    }

    if (android && windowsInstaller && windowsPortable) break;
  }

  return {
    version: latest.tag_name!,
    androidVersion,
    windowsVersion,
    releaseDate: formatDate(latest.published_at),
    releasePageUrl:
      latest.html_url || `https://github.com/${OWNER}/${REPO}/releases`,
    notes: parseBullets(latest.body),
    android,
    windowsInstaller,
    windowsPortable,
    source: "github-api",
  };
}

async function fetchExpandedAssets(tag: string): Promise<ReleaseAsset[]> {
  const url = `https://github.com/${OWNER}/${REPO}/releases/expanded_assets/${encodeURIComponent(
    tag
  )}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "alihaider-portfolio-release-sync" },
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const html = await res.text();

  const assets: ReleaseAsset[] = [];
  const rowRegex =
    /<li[^>]*>[\s\S]*?href="(\/[^"]+\/releases\/download\/[^"]+)"[\s\S]*?<\/li>/gi;
  let match: RegExpExecArray | null;
  while ((match = rowRegex.exec(html)) !== null) {
    const block = match[0];
    const relHref = match[1];
    const filename = decodeURIComponent(relHref.split("/").pop() || "");
    if (!/\.(apk|exe)$/i.test(filename)) continue;
    const sizeMatch = block.match(/([0-9.]+\s*(?:MB|KB|GB))/i);
    assets.push({
      filename,
      size: sizeMatch ? sizeMatch[1] : "",
      url: `https://github.com${relHref}`,
    });
  }
  return assets;
}

async function resolveFromGitHubHtml(): Promise<ResolvedRelease | null> {
  const res = await fetch(`https://github.com/${OWNER}/${REPO}/releases`, {
    headers: { "User-Agent": "alihaider-portfolio-release-sync" },
    next: { revalidate: 300 },
  });
  if (!res.ok) return null;
  const html = await res.text();

  const tagRegex = new RegExp(
    `/${OWNER}/${REPO}/releases/tag/([^"'\\s<]+)`,
    "g"
  );
  const tags: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = tagRegex.exec(html)) !== null) {
    const tag = decodeURIComponent(m[1]);
    if (!tags.includes(tag)) tags.push(tag);
    if (tags.length >= 5) break;
  }
  if (!tags.length) return null;

  const latestTag = tags[0];
  let android: ReleaseAsset | null = null;
  let androidVersion = latestTag;
  let windowsInstaller: ReleaseAsset | null = null;
  let windowsPortable: ReleaseAsset | null = null;
  let windowsVersion = latestTag;

  for (const tag of tags) {
    const assets = await fetchExpandedAssets(tag);
    if (!android) {
      const apk = assets.find((a) => /\.apk$/i.test(a.filename));
      if (apk) {
        android = apk;
        androidVersion = tag;
      }
    }
    if (!windowsInstaller || !windowsPortable) {
      const exes = assets.filter((a) => /\.exe$/i.test(a.filename));
      if (exes.length) {
        const inst =
          exes.find((a) => /(setup|installer)/i.test(a.filename)) || exes[0];
        const port = exes.find((a) => a !== inst) || inst;
        if (!windowsInstaller && inst) {
          windowsInstaller = inst;
          windowsVersion = tag;
        }
        if (!windowsPortable && port) {
          windowsPortable = port;
        }
      }
    }
    if (android && windowsInstaller && windowsPortable) break;
  }

  return {
    version: latestTag,
    androidVersion,
    windowsVersion,
    releaseDate: "Latest Release",
    releasePageUrl: `https://github.com/${OWNER}/${REPO}/releases/tag/${encodeURIComponent(
      latestTag
    )}`,
    notes: null,
    android,
    windowsInstaller,
    windowsPortable,
    source: "github-html",
  };
}

export async function GET() {
  let resolved: ResolvedRelease | null = null;

  try {
    resolved = await resolveFromGitHubApi();
  } catch {
    resolved = null;
  }

  if (!resolved) {
    try {
      resolved = await resolveFromGitHubHtml();
    } catch {
      resolved = null;
    }
  }

  if (!resolved) {
    return NextResponse.json(
      { error: "Unable to resolve GitHub releases" },
      { status: 502 }
    );
  }

  return NextResponse.json(resolved, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
