// Only the Pages build has a release number. Local previews work offline.
const release = Number(document.querySelector('meta[name="release"]')?.content);
if (release && location.protocol.startsWith("http")) {
  const current = new URL(location.href);
  if (Number(current.searchParams.get("_release")) <= release && current.searchParams.has("_release")) {
    current.searchParams.delete("_release");
    current.searchParams.delete("_retry");
    history.replaceState(history.state, "", current);
  }

  let checking = false;
  async function checkRelease() {
    if (checking || document.hidden || !navigator.onLine) return;
    checking = true;
    try {
      // A unique query bypasses shared caches as well as the browser cache.
      const response = await fetch("release.txt?t=" + Date.now(), { cache: "no-store" });
      if (!response.ok) return;
      const latest = Number(await response.text());
      if (!Number.isSafeInteger(latest) || latest <= release) return;

      const next = new URL(location.href);
      // If a CDN edge still returns old HTML, do not redirect in a loop.
      const attempted = Number(next.searchParams.get("_release"));
      if (attempted > latest) return;
      if (attempted === latest) {
        if (Date.now() - Number(next.searchParams.get("_retry")) < 60000) return;
      }
      next.searchParams.set("_retry", Date.now());
      next.searchParams.set("_release", latest);
      location.replace(next);
    } catch {
      // Keep the current portfolio usable if the network is unavailable.
    } finally {
      checking = false;
    }
  }
  window.addEventListener("pageshow", checkRelease);
  window.addEventListener("online", checkRelease);
  document.addEventListener("visibilitychange", checkRelease);
  setInterval(checkRelease, 60000);
}

