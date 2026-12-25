/* GJCC-EDITOR: instalar como app. Autor e desenvolvedor: Gabriel Carlos Cambinza */
var V="gjcc-v1";
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(["./","index.html","styles.css","app.js","data.js","manifest.webmanifest","icon-192.png"])}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
if(/\.(jpe?g|png|svg|webp)$/i.test(r.url)){e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(n){var c=n.clone();caches.open(V).then(function(x){x.put(r,c)});return n})}))}
else{e.respondWith(fetch(r).then(function(n){var c=n.clone();caches.open(V).then(function(x){x.put(r,c)});return n}).catch(function(){return caches.match(r).then(function(h){return h||caches.match("index.html")})}))}});
