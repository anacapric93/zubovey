const CACHE = "zubovey-v3";
const ASSETS = ["./outfit-9.png", "./outfit-8.png", "./ded-full-6.png", "./catch-room.jpg", "./outfit5-pants.png", "./acc-35.png", "./outfit-16.png", "./outfit-14.png", "./acc-37.png", "./ded-full-4.png", "./brush-narod.png", "./ded-full-5.png", "./outfit5-top.png", "./outfit8-pants.png", "./acc-36.png", "./outfit-15.png", "./mouth.jpg", "./outfit-11.png", "./index.html", "./gem-topaz.png", "./ded-full-1.png", "./fx-plaque.png", "./outfit-10.png", "./fx-foam.png", "./outfit-12.png", "./zubovey-web.png", "./ded-full-2.png", "./ded-full-3.png", "./outfit-13.png", "./gem-citrin.png", "./brush-21.png", "./outfit6-top.png", "./gem-malachit.png", "./zub-face.png", "./brush-20.png", "./icon-192.png", "./brush-forest.png", "./acc-40.png", "./brush-22.png", "./shoes-29.png", "./brush-rainbow.png", "./outfit9-pants.png", "./shoes-28.png", "./brush-23.png", "./qr-server.png", "./qr-lan.png", "./chest.png", "./icon-180.png", "./brush-26.png", "./brush-24.png", "./brush-18.png", "./brush-snow.png", "./outfit6-full.png", "./outfit7-full.png", "./outfit7-top.png", "./fx-sparkle.png", "./brush-19.png", "./brush-mint.png", "./brush-25.png", "./ladder.png", "./outfit7-pants.png", "./karies-5.png", "./zub-2.png", "./zub-3.png", "./karies-4.png", "./outfit6-full-brush.png", "./gem-agat.png", "./chest-full.png", "./outfit9-full-brush.png", "./brush-cloud.png", "./brush-17.png", "./shoes-34.png", "./karies-6.png", "./zub-1.png", "./brush-sun.png", "./tooth-broken.png", "./tooth-crack.png", "./shoes-31.png", "./karies-3.png", "./zub-4.png", "./karies-2.png", "./shoes-30.png", "./outfit8-full-brush.png", "./tale-data.js", "./zub-avatar.png", "./shoes-32.png", "./outfit7-full-brush.png", "./tooth-tilt.png", "./karies-1.png", "./shoes-27.png", "./shoes-33.png", "./outfit8-full.png", "./outfit9-full.png", "./outfit5-full-brush.png", "./outfit6-pants.png", "./gem-yantar.png", "./outfit8-top.png", "./outfit5-full.png", "./outfit-1.png", "./zubovey-class.png", "./gem-rodunit.png", "./brush-berry.png", "./brush-star.png", "./tooth-fall.png", "./star.png", "./manifest.webmanifest", "./mouse-4.png", "./outfit-3.png", "./outfit-2.png", "./acc-beads.png", "./mouse-1.png", "./brush-gold.png", "./outfit-6.png", "./outfit-7.png", "./outfit9-top.png", "./acc-38.png", "./mouse-2.png", "./tooth-formula-base.jpg", "./outfit-5.png", "./outfit-4.png", "./icon-512.png", "./mouse-3.png", "./acc-39.png", "./teeth/tooth-71.png", "./teeth/tooth-65.png", "./teeth/tooth-64.png", "./teeth/tooth-72.png", "./teeth/tooth-73.png", "./teeth/tooth-63.png", "./teeth/tooth-62.png", "./teeth/tooth-74.png", "./teeth/tooth-61.png", "./teeth/tooth-75.png", "./teeth/tooth-51.png", "./teeth/tooth-53.png", "./teeth/tooth-84.png", "./teeth/tooth-85.png", "./teeth/tooth-52.png", "./teeth/tooth-81.png", "./teeth/tooth-55.png", "./teeth/tooth-82.png", "./teeth/tooth-83.png", "./teeth/tooth-54.png", "./teeth/positions.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit ||
      fetch(e.request).then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return resp;
      }).catch(() => caches.match("./index.html"))
    )
  );
});
