// Shared header for every unlocked portfolio page.
;(() => {
 const script=document.currentScript
 const root=new URL('.',script.src)
 const path=location.pathname.slice(root.pathname.length).replace(/(index\.html)?$/,'').replace(/\/$/,'')
 const old=document.querySelector('header')
 const resume=script.dataset.resume||old?.querySelector('a[href^="https://drive.google.com/"]')?.href
 const logo=new URL('assets/512-JW5ppzhYYYBq6OD0XJ1153ZZtg.png',root).href
 const header=document.createElement('header')
 header.id='nd-header'
 header.innerHTML=`<div class="nd-row"><a aria-label="Home" class="nd-brand"><img width="40" height="35" alt=""></a>
 <button type="button" aria-label="Menu" aria-expanded="false" aria-controls="nd-menu"></button><nav id="nd-menu" aria-label="Main"></nav></div>`
 const brand=header.querySelector('a'),menu=header.querySelector('nav'),button=header.querySelector('button')
 brand.href=root.href
 brand.firstChild.src=logo
 for(const [name,href] of [['Home',''],['About','about/'],['Resume',resume],['Contact me','contact/']]){
  if(href==null)continue
  const a=document.createElement('a')
  a.textContent=name
  a.href=new URL(href,root).href
  if(name==='Resume'){a.target='_blank';a.rel='noopener'}
  else if(href.replace(/\/$/,'')===path)a.setAttribute('aria-current','page')
  menu.append(a)
 }
 if(!resume && script.resumeReady)script.resumeReady.then(url=>{
  if(!url)return
  const link=document.createElement('a')
  link.href=url;link.textContent='Resume';link.target='_blank';link.rel='noopener'
  menu.lastChild.before(link)
 })
 const style=document.createElement('style')
 style.textContent=`
 body header:not(#nd-header){display:none!important}
 #nd-header,#nd-header *{box-sizing:border-box}
 #nd-header{position:absolute;top:0;left:0;width:100%;height:auto;display:block;background:#0d0d0d;z-index:10000;color:white;-webkit-text-size-adjust:100%;text-size-adjust:100%}
 #nd-header .nd-row{margin:auto;display:flex;justify-content:space-between;align-items:center;padding:16px 40px;max-width:1520px}
 #nd-header .nd-brand,#nd-header img{width:40px;height:35px;display:block;object-fit:contain}
 #nd-header button{display:none}
 #nd-menu{display:flex;align-items:center;justify-content:center;gap:24px;position:static;width:auto;background:#0d0d0d;padding:0}
 #nd-menu a{display:block;color:#c2c2c2;text-decoration:none;font:500 14px/1.2 Inter,sans-serif;letter-spacing:-.01em;transition:color .2s,background .2s;touch-action:manipulation}
 #nd-menu a:last-child{border-radius:30px;background:#262626;padding:12px 20px}
 #nd-menu a:hover,#nd-menu a[aria-current]{color:#fff}
 #nd-menu a:last-child:hover{background:#373737}
 body.nd-furday{padding-top:73px}
 @media(max-width:809.98px){
 body.nd-furday{padding-top:60px}
 #nd-header{position:fixed}
 #nd-header .nd-row{height:60px;padding:8px 10px 8px 18px}
 #nd-header button{display:grid;place-content:center;gap:8px;appearance:none;width:44px;height:44px;padding:0;border:none;background:transparent;cursor:pointer;touch-action:manipulation}
 #nd-header button:before,#nd-header button:after{content:"";width:20px;height:1px;background:#c2c2c2;transition:transform .22s}
 #nd-header button[aria-expanded=true]:before{transform:translateY(4.5px) rotate(45deg)}
 #nd-header button[aria-expanded=true]:after{transform:translateY(-4.5px) rotate(-45deg)}
 #nd-menu{display:none;position:absolute;top:60px;left:0;width:100%;padding:7px 0 32px;gap:1px;flex-direction:column;max-height:calc(100dvh - 60px);overflow:auto;justify-content:flex-start}
 #nd-menu a:not(:last-child){padding:16px 24px}
 #nd-menu a:last-child{margin-top:16px}
 #nd-header button[aria-expanded=true]+nav{display:flex}
 }`
 const toggle=open=>button.setAttribute('aria-expanded',String(open))
 button.onclick=()=>toggle(button.getAttribute('aria-expanded')!=='true')
 document.addEventListener('click',e=>{if(!button.contains(e.target))toggle(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){toggle(false);button.focus()}})
 window.addEventListener('pageshow',()=>toggle(false))
 matchMedia('(max-width:809.98px)').addEventListener('change',()=>toggle(false))
 if(path==='furday')document.body.classList.add('nd-furday')
 document.head.append(style)
 document.body.prepend(header)
})()
// Use the published document for each page. The bundled router only knows
// the original projects and can otherwise restore an outdated home screen.
;(() => {
 const root = new URL('.', document.currentScript.src)
 const pages = new Set(['', 'work', 'about', 'contact', 'health', 'goal', 'sav-2', 'scarlet/copy', 'furday'])
 function route(url) {
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return
  const slug = url.pathname.slice(root.pathname.length).replace(/(?:^|\/)index\.html$/, '').replace(/\/$/, '')
  if (pages.has(slug)) return slug === 'work' ? '' : slug
 }
 const projects=new Set(['health','goal','sav-2','scarlet/copy','furday'])
 function stamp(link){
  if(typeof link.href!=="string")return
  const url=new URL(link.href,document.baseURI)
  if(!projects.has(route(url))||url.searchParams.get('v')==='cards8')return
  url.pathname=root.pathname+route(url)+"/"
  url.searchParams.set('v','cards8')
  link.href=url.href
 }
 function update(node){
  if(node.matches?.('a[href]'))stamp(node)
  node.querySelectorAll?.('a[href]').forEach(stamp)
 }
 update(document.body)
 new MutationObserver(records=>{
  for(const record of records)record.addedNodes.forEach(update)
 }).observe(document.body,{childList:true,subtree:true})
 window.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]')
  if (!link || event.defaultPrevented || event.button !== 0 || link.hasAttribute('download')) return
  const target = new URL(link.href, document.baseURI)
  const slug = route(target)
  if (slug === undefined) return
  if (target.hash && route(location) === slug) return
  event.stopImmediatePropagation()
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || (link.target && link.target !== '_self')) return
  event.preventDefault()
  target.pathname = root.pathname + (slug ? slug + '/' : '')
  if(projects.has(slug))target.searchParams.set('v','cards8')
  location.assign(target.href)
 }, true)
})()
