const CACHE = 'legaldesk-sec-v62';

const ASSETS = [
  './',
  './index.html',
  './style.css',
  './desktop.css',
  './data.js',
  './app.js',
  './ux.js',
  './security.js',
  './triage-extra.js',
  './checklist-extra.js',
  './manifest.json',
  './icon.svg',
  './about.html',
  './privacy.html',
  './terms.html',
  './contact.html'
];

// Install: core files pre-cache karo (agar koi file missing ho to bhi install na toote)
self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(cache){
      return Promise.all(
        ASSETS.map(function(url){
          return cache.add(url).catch(function(){ /* ignore missing */ });
        })
      );
    })
  );
  self.skipWaiting();
});

// Activate: purane saare caches delete karo aur turant control lo
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(k){ return k !== CACHE; })
            .map(function(k){ return caches.delete(k); })
      );
    }).then(function(){
      return self.clients.claim();
    })
  );
});

// Fetch: same-origin GET ke liye Network-First, offline par cache fallback
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch(err){ return; }

  // Sirf apni origin ki files cache karo
  if(url.origin !== self.location.origin) return;

  // Badi PDFs ko cache mat karo (storage bachane ke liye)
  if(url.pathname.indexOf('/pdfs/') !== -1) return;

  e.respondWith(
    fetch(req).then(function(res){
      if(res && res.status === 200 && res.type === 'basic'){
        var copy = res.clone();
        caches.open(CACHE).then(function(cache){
          cache.put(req, copy).catch(function(){});
        }).catch(function(){});
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(cached){
        if(cached) return cached;
        if(req.mode === 'navigate') return caches.match('./index.html');
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});