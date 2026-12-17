const root=self.registration.scope
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
const mime={js:'text/javascript',mjs:'text/javascript',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',woff:'font/woff',json:'application/json',gif:'image/gif'}
self.addEventListener('fetch',event=>{
 const url=event.request.url
 if(!url.startsWith(root))return
 if(event.request.mode==='navigate'){
  const page=url.slice(root.length).split('?')[0].replace(/index[.]html$/,'').replace(/\/$/,'')
  if(['','scarlet/copy','goal','health','sav-2','furday'].includes(page)){
   event.respondWith(fetch(event.request,{cache:'no-cache'}))
  }
  return
 }
 const path=url.slice(root.length).split('?')[0]
 if(!path.startsWith('assets/')&&path!=='contact.js')return
 event.respondWith(load(event.clientId,path).catch(()=>new Response('Locked',{status:403,headers:{'Cache-Control':'no-store'}})))
})
async function load(id,path){
 // WebKit can briefly lose sight of a window during navigation.
 if(!id)throw Error()
 let client
 for(const delay of [0,60,180,450,950]){
  if(delay)await new Promise(done=>setTimeout(done,delay))
  client=await clients.get(id).catch(()=>null)
  if(!client)client=(await clients.matchAll({type:'window'})).find(win=>win.id===id)
  if(client)break
 }
 if(!client)throw Error()
 const c=new MessageChannel()
 const info=await new Promise((resolve,reject)=>{
  const timer=setTimeout(reject,12000)
  c.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data);c.port1.close()}
  client.postMessage('portfolio-key',[c.port2])
 })
 const data=new TextEncoder().encode(path)
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('')
 const res=await fetch(root+'vault/'+info.version+'-'+hash+'.bin')
 if(!res.ok)throw Error()
 const bytes=new Uint8Array(await res.arrayBuffer())
 const body=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:data},info.key,bytes.slice(12))
 return new Response(body,{headers:{'Content-Type':mime[path.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store'}})
}
