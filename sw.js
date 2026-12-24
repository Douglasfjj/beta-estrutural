self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Beta Estrutural',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Beta Estrutural',{body:d.body||'Abra o Beta Estrutural para ler.',icon:'icone-192.png',badge:'icone-192.png',tag:d.ordem?'beta-op-'+d.id:'beta-msg-'+(d.de||''),renotify:true,data:{de:d.de||'',ordem:d.ordem||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const nd=e.notification.data||{},de=nd.de||'',op=nd.ordem||'';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.postMessage(op?{ordem:op}:{chat:de});return c.focus()}}return clients.openWindow('./'+(op?'?ordem='+op:de?'?chat='+de:''))}))});