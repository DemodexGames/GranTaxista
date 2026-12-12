/*
 * Service worker de Gran Taxista (lo genera `vite build` a partir de esta plantilla: la lista de
 * archivos y la versión se rellenan solas). Guarda el juego en el teléfono o la PC para que abra
 * rápido y funcione sin internet.
 */
const VERSION = 'mxjy4kzh';
const CACHE = `gran-taxista-${VERSION}`;
const PRECACHE = ["assets/dog/BlackDog.png","assets/dog/DogGlb.glb","assets/effects/explosion.png","assets/effects/flame.png","assets/effects/LICENSE.txt","assets/effects/smoke.png","assets/index-7mjyw7Bu.js","assets/index-Cttj_h2S.css","assets/vehicles/abandoned.glb","assets/vehicles/ambulance.glb","assets/vehicles/blocks.glb","assets/vehicles/burnt.glb","assets/vehicles/bus.glb","assets/vehicles/cruiser.glb","assets/vehicles/delivery.glb","assets/vehicles/hatchback.glb","assets/vehicles/hearse.glb","assets/vehicles/moto.glb","assets/vehicles/pickup.glb","assets/vehicles/sedan.glb","assets/vehicles/suv.glb","assets/vehicles/taxi.glb","assets/vehicles/tow.glb","assets/vehicles/van.glb","assets/vehicles/wagon.glb","assets/weapons/axe.glb","assets/weapons/grenade.glb","assets/weapons/knife.glb","assets/weapons/machete.glb","assets/weapons/pistol.glb","assets/weapons/revolver.glb","assets/weapons/rifle.glb","assets/weapons/rocket.glb","assets/weapons/shotgun.glb","assets/weapons/smg.glb","assets/weapons/sniper.glb","audio/ambiente.mp3","audio/claxon-carro.mp3","audio/claxon-rapidito.mp3","audio/claxon.wav","audio/explosion.wav","audio/menu.mp3","audio/motor-carro.wav","audio/motor-moto.wav","audio/pasos-concreto.wav","audio/pasos-grama.wav","characters/models/animations.glb","characters/models/ct_builder.glb","characters/models/cy_babushka.glb","characters/models/gh_innkeeper.glb","characters/models/kb_track_walker.glb","characters/models/nb_patrol.glb","characters/models/op_sergeant.glb","characters/models/so_head_nurse.glb","characters/models/sy_boss.glb","characters/textures/actriz.png","characters/textures/arbitro.png","characters/textures/armando.png","characters/textures/carlos.png","characters/textures/ces.png","characters/textures/chayo.png","characters/textures/chele.png","characters/textures/cop.png","characters/textures/dancer0.png","characters/textures/dancer1.png","characters/textures/dancer2.png","characters/textures/doctora.png","characters/textures/futbol_azul0.png","characters/textures/futbol_azul1.png","characters/textures/futbol_blanco0.png","characters/textures/futbol_blanco1.png","characters/textures/gang0.png","characters/textures/gang1.png","characters/textures/gang2.png","characters/textures/gang3.png","characters/textures/guard.png","characters/textures/kevin.png","characters/textures/maria.png","characters/textures/mirna.png","characters/textures/mom.png","characters/textures/mystery.png","characters/textures/patron.png","characters/textures/ped0.png","characters/textures/ped1.png","characters/textures/ped10.png","characters/textures/ped11.png","characters/textures/ped12.png","characters/textures/ped13.png","characters/textures/ped14.png","characters/textures/ped15.png","characters/textures/ped16.png","characters/textures/ped17.png","characters/textures/ped2.png","characters/textures/ped3.png","characters/textures/ped4.png","characters/textures/ped5.png","characters/textures/ped6.png","characters/textures/ped7.png","characters/textures/ped8.png","characters/textures/ped9.png","characters/textures/periodista1.png","characters/textures/periodista2.png","characters/textures/ropa_carlos_azul.png","characters/textures/ropa_carlos_blanca.png","characters/textures/ropa_carlos_motagua.png","characters/textures/ropa_carlos_olimpia.png","characters/textures/ropa_carlos_roja.png","characters/textures/ropa_carlos_verde.png","characters/textures/soldier.png","characters/textures/streamer.png","characters/textures/tuerto.png","characters/textures/void.png","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","licenses/three-MIT.txt","licenses/volumetric-clouds-MIT.txt","manifest.webmanifest","menu/logo.png","vegetation/psx_billboard_oak.glb","vegetation/psx_billboard_pine.glb","vegetation/psx_bush.glb","vegetation/psx_bush_low.glb","vegetation/psx_oak.glb","vegetation/psx_palm.glb","vegetation/psx_pine.glb","vegetation/psx_pine_small.glb","vegetation/README-source.txt","video/intro.mp4"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // De a poco: si un archivo falla, los demás se guardan igual (se reintenta al usarlo)
      const list = ['./', ...PRECACHE];
      for (let i = 0; i < list.length; i += 6) {
        await Promise.all(list.slice(i, i + 6).map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})));
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('gran-taxista-') && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // El video de la intro (decenas de MB) va directo de internet: no se guarda en el teléfono
  // (si no hay conexión, la intro se salta sola)
  if (url.pathname.endsWith('.mp4')) return;

  // La página: primero la red (para recibir actualizaciones), si no hay, la guardada
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          const cache = await caches.open(CACHE);
          cache.put('./', res.clone()).catch(() => {});
          return res;
        } catch {
          return (await caches.match('./')) ?? (await caches.match(req)) ?? Response.error();
        }
      })(),
    );
    return;
  }

  // Todo lo demás: lo guardado al instante; si no está, se descarga y se guarda
  event.respondWith(
    (async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      const ranged = req.headers.has('range');
      const res = await fetch(req);
      // (las respuestas parciales del audio no se pueden guardar: se guarda el archivo entero aparte)
      if (res.ok && res.status === 200 && !ranged) {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      } else if (ranged && res.status === 206) {
        caches.open(CACHE).then((cache) => cache.add(url.pathname)).catch(() => {});
      }
      return res;
    })(),
  );
});
