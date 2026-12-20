/* Nahtstelle: Service Worker nur für die Installation als App. Er speichert nichts zwischen, das Spiel lädt immer die aktuelle Version. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
