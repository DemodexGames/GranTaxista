/*
 * Service worker de Gran Taxista (lo genera `vite build` a partir de esta plantilla: la lista de
 * archivos y la versión se rellenan solas). Guarda el juego en el teléfono o la PC para que abra
 * rápido y funcione sin internet.
 */
const VERSION = 'mx5f8c00';
const CACHE = `gran-taxista-${VERSION}`;
const PRECACHE = [".git/COMMIT_EDITMSG",".git/config",".git/description",".git/HEAD",".git/hooks/applypatch-msg.sample",".git/hooks/commit-msg.sample",".git/hooks/fsmonitor-watchman.sample",".git/hooks/post-update.sample",".git/hooks/pre-applypatch.sample",".git/hooks/pre-commit.sample",".git/hooks/pre-merge-commit.sample",".git/hooks/pre-push.sample",".git/hooks/pre-rebase.sample",".git/hooks/pre-receive.sample",".git/hooks/prepare-commit-msg.sample",".git/hooks/push-to-checkout.sample",".git/hooks/sendemail-validate.sample",".git/hooks/update.sample",".git/index",".git/info/exclude",".git/logs/HEAD",".git/logs/refs/heads/main",".git/objects/04/dfdf9791c332d3e2e3a98e3e1ccfec1c04eb02",".git/objects/06/11ff2c13f0b5ac10151d92fbf711a31c14d517",".git/objects/0a/c793d79cef747a3e7dbc700b17f07abec02fcc",".git/objects/0c/6ae182a62cca059d64a9a2c1a3fbd3d25f796e",".git/objects/0f/be5747d7b3095622af560fc815095e28391d9c",".git/objects/10/c64db391b732b1adcfcb69b1609a686ff08b2a",".git/objects/15/6492eef6e3e448930bd17ca1fae0887519bacd",".git/objects/15/6cfdcc867f0357de9eddbfdcfc6cb2aae6dbe3",".git/objects/18/f61fce197db7970888d8d3864809c15e82c8ba",".git/objects/1b/37f885a1eb4581697ed02fc273ede6031cd228",".git/objects/1c/2c0bb73dc1d0aff44f37e041ec9943a638483d",".git/objects/1d/8348c386903186561807d4ccdb57ae958c9d7b",".git/objects/1e/49617034963c268047ae2ced2fcc3cdd9eea8a",".git/objects/1f/99a8a427b93ee7cbf09a964c13c817fa5421a7",".git/objects/20/381989590f61abdc7594b06ffc68d12aa69bbe",".git/objects/24/6af21653978a4577be127cd909af692ac23ea2",".git/objects/25/0646bc1da58fe7f45b4ea82d2b67bfc6c9da39",".git/objects/27/b82b7a9346e57ce7f7f0305aa15fb2b83cfc2c",".git/objects/29/393b97cd89784f24c85f317f0755e6a0e23ebb",".git/objects/29/8a785a7d66150997c13db703c27cf8028956e4",".git/objects/29/dfadf2dd281173964680dd58988f952e1d61b9",".git/objects/2c/af1c1dddb02b60965aea32d0fd1ffbdd46d103",".git/objects/2e/024ec821ce8c1663f708713d09dcd301f18703",".git/objects/31/9131e99c02dbf4da02a5d49e60c69c3acebc66",".git/objects/31/b39697eecfa283986b945cee144c2a32a3e25e",".git/objects/3b/150d29c78c320ad0e7404e392e40eb7b183af8",".git/objects/3c/f43976d16dd19812447ff5605d80ec3fcc0af0",".git/objects/3d/0642507ec16fd25b8a2cbc51f3c1c7a35fada4",".git/objects/3d/7c81bae34832eecd4d123ef1f1c1d732abbd62",".git/objects/40/b9064e252b8a5dfa601e606ffa02caec70e26c",".git/objects/44/610385027cdf056ce7dde7fd2a7b578630b07f",".git/objects/45/0e9cb894716af983d9456292e4c42a9305a9f9",".git/objects/45/58993c35b2b9aaf3ba885dcadbc72a24937fbd",".git/objects/47/afac16884536d5012f58ed1c602977eb1159c4",".git/objects/48/702881a9c962b5f5415d0373443835169b1bf3",".git/objects/48/f06250e7a4dd956d59ae021ed01aa454290646",".git/objects/4a/35c6e72b1dce6909f66f9b5892255189000aaf",".git/objects/4b/bb4d9765308e307f089d71650f048337de5296",".git/objects/4c/cdf1a56d40b154cdcac41406f306688a48997b",".git/objects/4d/c569f1bf1ce0f56a1422205a56d27bf7028fd1",".git/objects/4e/26a4daa3296099dcb45e4f550e74356714f5a3",".git/objects/4e/fd5d172dcfef767cd1826ac54eabfae57db222",".git/objects/4f/d599dde06f2929e8d13b203f6ac52cc29dab59",".git/objects/50/4203c7c70bedbad6ba5cb82d081107479ec21b",".git/objects/50/52f6d7e574cf77c53ec49a8d244bc5525ba9d0",".git/objects/51/485498c05ffcdf753945ba22165455dab267fb",".git/objects/52/8405d639e1a50c8d8332874b9456d26977cb26",".git/objects/53/0709da6aef1b8f2eef1efaef016b7d796945ed",".git/objects/53/9993ee99e866bcbc8f49470192ecfcd7a18746",".git/objects/54/375558675249f555e545cbf438f46e067c723a",".git/objects/56/ce4df8eadfee51a5262dc4b042f049793274a7",".git/objects/59/1dedfd67c10e080a6ecac3b6272023ad4823ac",".git/objects/59/4205329233d8e4cb968ea551eb095e030b3878",".git/objects/5b/cfa32a3bf97a9cd07faa72b1ef9dbd8da99381",".git/objects/5b/d59ee0842aa8bacce5ddf9252555b04506b0e8",".git/objects/5c/1436e5e4e95404de584fe7c09dad9faafe584b",".git/objects/63/6b9d89d17ac882fc3fc497c94862ef8f0f91e4",".git/objects/64/325127bd90ffc419c4467ffde17ef87d3f60d0",".git/objects/65/ccb42a3ea031e5d36cdc2e09c663a83a90ab8a",".git/objects/65/f8370c27d15a05df3304c19943c79101813f40",".git/objects/68/d8708805adc0ce6139a220e463e82e07f9d54c",".git/objects/69/863204ca47b6bc6da5858c99b858041617be8e",".git/objects/6d/0795a46c55f3115c63e0aa461c3670ec44c2ed",".git/objects/71/acb2e4d5c239af8b26d5e58c94e1d1efe2713c",".git/objects/73/153b05c152f9c105cd9ad451c0c4b6d4306aeb",".git/objects/76/39170bf078ab7d619fa019811e3d40c9074b24",".git/objects/78/c4e9aff8945206ca1e7cdbb976a79c24324fe0",".git/objects/7a/8edd37d4f6c189de0b49dac2e628a5f6bc72fb",".git/objects/7b/2df4ccb9868ea331bbf206285d0c1dcd4cbf8f",".git/objects/7b/caf8dac7a1a243f30f553cefff184db3b8337e",".git/objects/7b/fa5973662a6778dffbecf049af9c9e0e9293cf",".git/objects/7c/5f53392ad4e82abef236a8b7cb08123f17fc7c",".git/objects/7d/9da776c3fb5b6a8240c0ce3292cdf73abe09a8",".git/objects/7e/8264fd09ce50c8b9f44ceef24924fccf8092d3",".git/objects/7f/040791b0ab7205ed4ccf325ca3a69d2132af54",".git/objects/80/ae9cae5b81ab64a48b71413606c3e544dd3f3b",".git/objects/82/63914ee6d6e6351b6c4562f6cda0e6a8b2c44d",".git/objects/89/d2df4784d66fffde72597545c3ea28293e026e",".git/objects/8c/1a011ebd90e4fb792838318786d5acfd057f58",".git/objects/91/4bae36adf6199b3af76b346de1c26eb81152ae",".git/objects/95/f640c03601f449e7f6bb8565043c1ab687b6a9",".git/objects/98/39aa0825dd1deae1fbe961590e28dfbd1b2b42",".git/objects/99/323b25a926f6c5be16f22eac6118a5c5c8fd73",".git/objects/9a/1dd78c5e07dc39b9ddca2da3903066223683e0",".git/objects/9a/8661b1a6d6c070d8049bd97f2481099457f5ce",".git/objects/9e/b3c466948b9820f36e48e9395fb1a037a7afbe",".git/objects/a1/86492a20be90d974cc1778806b6cb8ff820ded",".git/objects/a1/f8fb3d44f7c74e3ccf6f31beef1c4aaeb4109a",".git/objects/a2/1a50b44e5b512511e9f67225cd3316732ff4e2",".git/objects/a2/4e9fbadb9e07a43db76abaacce7bc742117cb9",".git/objects/a4/532021f9132f84889076a70d169b825e282919",".git/objects/a5/561f8c536532d725de993c1764e2a03ff7aee0",".git/objects/a6/8a81d2dff63345fb8a1a344eb22218c278092f",".git/objects/a8/22783df552b0b19c7c718ae8bae25a3f420eca",".git/objects/a8/92de0128d95ef4b64e7ae3fac880497ad934d0",".git/objects/a8/96bc063198b99297e43fe466bd5c532f6ff43f",".git/objects/a9/29b414851c73bde946f61b6284ef77d7d694ce",".git/objects/ab/67771a0841a7cdb0c1058407dfb4b55998479d",".git/objects/ab/d38ee0d2482f54804cfcdcc326bd831215cbd1",".git/objects/ac/71b716b1bb0b1718f71550219dc23f911cd1e8",".git/objects/b2/5647f9ea94a20d2212a6e8541acb81d7749088",".git/objects/b4/cbc97cd94379434334f84ca0856e85627ad3b6",".git/objects/b7/16de7f78caa304f7ce19a30e3ac4b3d3671aea",".git/objects/b8/aea6df03d09ee0db12813018a0357ba8caa7f8",".git/objects/b9/9fb14b2bb23944ae2751ba7ee426c1fc4749ee",".git/objects/bd/bcb2dfd42a33578c7cb819387a81aa7d5c1f09",".git/objects/bf/31d71e4a5e1270dc6b5b056090dd934e6b42e1",".git/objects/c0/3816d489973d393b7eec0f2582dde861d55ddd",".git/objects/c3/70b0eb6882bd20938945c00cf7436e5904a2b6",".git/objects/c4/6ef68348dd88ea1688f89331f54d6a754fb56a",".git/objects/c5/1e8d4af2d106f8c3f9bcf715508bf4fedb33d8",".git/objects/c6/06954f8191b49c7750c9082a7e3793f95c6aa4",".git/objects/c7/33f34e8e0c7cf7ec0ead10b0059bc04914ff52",".git/objects/c8/ae5a00a268e3717f8c8841245b779561c27fe4",".git/objects/c8/ff717c5eb8baf091d5d0acea8effca23d57831",".git/objects/c9/c1217f404a37dbbb84c55e9fc0cb61e28f9862",".git/objects/cb/ad4e2b4982c551c528198948000a1cc0ddefc1",".git/objects/d3/8152415032a64feb872655a998138cffe7e34e",".git/objects/d7/18804bb3560c462fef91119ccb04ff7937ab49",".git/objects/d9/e4651211689a697ab85c55a57b82f5e3fe773b",".git/objects/db/117cbee499835a99af0c77fb5b4e4c0a61da74",".git/objects/db/22307c4d184f840babfc7de3bd20679f06c866",".git/objects/dc/8c0edbce7178cad3c7b426c9cee9661e4129c0",".git/objects/dc/a39ed04da3b8a4d112375c28ba904aec4df5a1",".git/objects/dc/ba48dd9e1c3f6dbc600df786c71aa614bccee7",".git/objects/de/6f59f81dc789abed3a3e53eb5f2ef26e3b0ea7",".git/objects/df/15bc74a32d50ceb1aa5db77a43a1b805cd4575",".git/objects/e1/62de9e2d5ae96d55594eb7fb549c9af328d303",".git/objects/e3/42fbbd9840e45b78ea5dc7d662a5fe195ea709",".git/objects/e3/9fd7862126354634ac3521784b6be1a35eeb34",".git/objects/e4/0e3f5a08eb797e8c5758928c3e722b44d18eed",".git/objects/e6/6bccec1baf4218ccdf99fd5dd8f893818290a7",".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391",".git/objects/e6/bc4bedd99e9b444eb9dbbd8466f86ce578027c",".git/objects/ea/4e0dcaef5ecb4f0c7b7c6cf6d22f5f9601c7c7",".git/objects/ea/ecf4a14ffab54951b856059e747723483b41bf",".git/objects/eb/2477d70b1b6eddab08836a9de4dd71dfa71956",".git/objects/ed/a4bcf2dc1655248e11ca3362daea6fdd69e50a",".git/objects/ed/cdd9376bf4fcf2b7c0b575afbe16403c1e1cfa",".git/objects/ee/47d71c05d6aeb2ed53221330baff129404955c",".git/objects/ef/dddeff2b54dba49e57fb8d9c965d7c62a58ba6",".git/objects/f3/0c781d07854a2fc19c7f08825af9044a3026d0",".git/objects/f8/a5b0c679f0f0044813dcbdc4e3fb1b104324b7",".git/objects/fb/4d454a955d292204f236c7120c7690cb3fa6c5",".git/objects/fd/2a294431b753a108f6418c394fa5bed0c01fc5",".git/objects/fe/a3a3303f2ec06cd9d390284265864189ef4aa3",".git/refs/heads/main","assets/dog/BlackDog.png","assets/dog/DogGlb.glb","assets/index-Cttj_h2S.css","assets/index-DHS7jOd9.js","assets/vehicles/abandoned.glb","assets/vehicles/ambulance.glb","assets/vehicles/blocks.glb","assets/vehicles/burnt.glb","assets/vehicles/bus.glb","assets/vehicles/cruiser.glb","assets/vehicles/delivery.glb","assets/vehicles/hatchback.glb","assets/vehicles/hearse.glb","assets/vehicles/moto.glb","assets/vehicles/pickup.glb","assets/vehicles/sedan.glb","assets/vehicles/suv.glb","assets/vehicles/taxi.glb","assets/vehicles/tow.glb","assets/vehicles/van.glb","assets/vehicles/wagon.glb","assets/weapons/axe.glb","assets/weapons/grenade.glb","assets/weapons/knife.glb","assets/weapons/machete.glb","assets/weapons/pistol.glb","assets/weapons/revolver.glb","assets/weapons/rifle.glb","assets/weapons/rocket.glb","assets/weapons/shotgun.glb","assets/weapons/smg.glb","assets/weapons/sniper.glb","audio/ambiente.mp3","audio/claxon-carro.mp3","audio/claxon-rapidito.mp3","audio/claxon.wav","audio/explosion.wav","audio/menu.mp3","audio/motor-carro.wav","audio/motor-moto.wav","audio/pasos-concreto.wav","audio/pasos-grama.wav","characters/models/animations.glb","characters/models/ct_builder.glb","characters/models/cy_babushka.glb","characters/models/gh_innkeeper.glb","characters/models/kb_track_walker.glb","characters/models/nb_patrol.glb","characters/models/op_sergeant.glb","characters/models/so_head_nurse.glb","characters/models/sy_boss.glb","characters/textures/actriz.png","characters/textures/arbitro.png","characters/textures/armando.png","characters/textures/carlos.png","characters/textures/ces.png","characters/textures/chayo.png","characters/textures/chele.png","characters/textures/cop.png","characters/textures/dancer0.png","characters/textures/dancer1.png","characters/textures/dancer2.png","characters/textures/doctora.png","characters/textures/futbol_azul0.png","characters/textures/futbol_azul1.png","characters/textures/futbol_blanco0.png","characters/textures/futbol_blanco1.png","characters/textures/gang0.png","characters/textures/gang1.png","characters/textures/gang2.png","characters/textures/gang3.png","characters/textures/guard.png","characters/textures/kevin.png","characters/textures/maria.png","characters/textures/mirna.png","characters/textures/mom.png","characters/textures/mystery.png","characters/textures/patron.png","characters/textures/ped0.png","characters/textures/ped1.png","characters/textures/ped10.png","characters/textures/ped11.png","characters/textures/ped12.png","characters/textures/ped13.png","characters/textures/ped14.png","characters/textures/ped15.png","characters/textures/ped16.png","characters/textures/ped17.png","characters/textures/ped2.png","characters/textures/ped3.png","characters/textures/ped4.png","characters/textures/ped5.png","characters/textures/ped6.png","characters/textures/ped7.png","characters/textures/ped8.png","characters/textures/ped9.png","characters/textures/periodista1.png","characters/textures/periodista2.png","characters/textures/soldier.png","characters/textures/tuerto.png","characters/textures/void.png","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest","menu/logo.png","video/intro.mp4"];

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
