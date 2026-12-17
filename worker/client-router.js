// Cloudflare Worker: melayani *.enjhine.xyz untuk client.
// Subdomain yang terdaftar di clients.json -> folder clients/<nama>/ di GitHub Pages.
// Subdomain yang reserved -> diteruskan ke origin (tidak diubah).

const ORIGIN = "https://enjhine.github.io/enjhine.github.io";
const ROOT = "enjhine.xyz";
const REGISTRY = "https://enjhine.github.io/enjhine.github.io/clients.json";

let cache = { at: 0, data: null };

async function getRegistry() {
  // cache 5 menit agar tidak membebani GitHub
  if (cache.data && Date.now() - cache.at < 300000) return cache.data;
  const r = await fetch(REGISTRY, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!r.ok) throw new Error("registry unavailable");
  cache = { at: Date.now(), data: await r.json() };
  return cache.data;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (host === ROOT || !host.endsWith("." + ROOT)) {
      return fetch(request);
    }
    const sub = host.slice(0, -(ROOT.length + 1));

    let reg;
    try { reg = await getRegistry(); } catch (e) {
      return new Response("Layanan sementara tidak tersedia.", { status: 503 });
    }

    // subdomain reserved: teruskan ke origin normal
    if (reg.reserved.includes(sub)) return fetch(request);

    // subdomain client yang terdaftar
    if (reg.clients[sub] && reg.clients[sub].status === "active") {
      const path = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
      const target = `${ORIGIN}/clients/${sub}${path === "/" ? "/" : path}` + url.search;
      const res = await fetch(target, { headers: request.headers, redirect: "manual" });
      return new Response(res.body, res);
    }

    return new Response("Subdomain ini belum terdaftar.", {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};
