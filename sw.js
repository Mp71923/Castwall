// CastWall website: shows alerts from your CastWall PCs, even with the page closed.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {title: 'CastWall', body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'CastWall', {
    body: d.body || '', tag: d.tag || undefined, icon: 'icon-192.png', badge: 'icon-192.png',
    timestamp: d.t ? d.t * 1000 : Date.now(), data: {url: self.registration.scope + '#reports'}
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data || {}).url || self.registration.scope;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) { cs[i].navigate && cs[i].navigate(url).catch(function () {}); return cs[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
// lets browsers offer "Install app"; pages still always come fresh from the network
self.addEventListener('fetch', function () {});
