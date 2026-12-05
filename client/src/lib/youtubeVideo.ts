export function youtubeVideoId(mediaUrl: string): string | null {
  try {
    const url = new URL(mediaUrl);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;

    let id: string | null = null;
    if (url.hostname === "youtu.be") {
      id = url.pathname.slice(1);
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
      id = url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.match(/^\/embed\/([^/]+)$/)?.[1] ?? null;
    } else if (["youtube-nocookie.com", "www.youtube-nocookie.com"].includes(url.hostname)) {
      id = url.pathname.match(/^\/embed\/([^/]+)$/)?.[1] ?? null;
    }

    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}
