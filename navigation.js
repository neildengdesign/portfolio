// Let Framer handle normal taps. If its modules have not started, provide native links.
(()=>{
 const selector='header nav [data-framer-name="Icon"]'
 const mobile=matchMedia('(max-width:809.98px)')
 let panel,timer,cv=document.currentScript.dataset.resume,lastTouch=-1000
 const style=document.createElement('style')
 style.textContent='@media(max-width:809.98px){'+selector+'{cursor:pointer;touch-action:manipulation;pointer-events:auto}'+selector+'::after{content:"";position:absolute;inset:0}header nav a{touch-action:manipulation}}'
 document.head.append(style)
 function close(){clearTimeout(timer);panel?.remove();panel=null}
 function recover(){
  const button=[...document.querySelectorAll(selector)].find(el=>el.offsetWidth)
  if(!mobile.matches||!button||panel)return
  const nav=button.closest('nav')
  if([...nav.querySelectorAll('a')].some(a=>a.offsetWidth&&a.textContent.trim()))return
  const box=button.getBoundingClientRect()
  panel=document.createElement('nav')
  panel.setAttribute('aria-label','Mobile navigation')
  panel.style.cssText='position:fixed;z-index:2147483645;inset:0 0 auto;background:#0d0d0d;display:flex;flex-direction:column;align-items:center;gap:9px;padding:73px 0 22px;max-height:100dvh;overflow:auto;box-sizing:border-box'
  const logo=nav.querySelector('a')
  if(logo){
   const l=logo.cloneNode(true),r=logo.getBoundingClientRect()
   l.style.cssText='position:absolute;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px'
   l.setAttribute('aria-label','Home')
   panel.append(l)
  }
  const x=document.createElement('button')
  x.setAttribute('aria-label','Close menu')
  x.style.cssText='position:absolute;left:'+box.left+'px;top:'+box.top+'px;width:44px;height:44px;background:none;color:#ccc;border:none;font:24px Arial;cursor:pointer'
  x.textContent='×'
  x.onclick=()=>{close();button.focus({preventScroll:true})}
  panel.append(x)
  for(const [text,url] of [['Home','./'],['About','./about/'],['Resume',cv],['Contact me','./contact/']]){
   if(!url)continue
   const a=document.createElement('a')
   a.href=new URL(url,document.baseURI).href
   a.textContent=text
   a.style.cssText='display:block;text-align:center;font:14px/40px Inter,Arial,sans-serif;color:#ccc;text-decoration:none;min-width:116px;border-radius:24px;touch-action:manipulation;'+(text==='Contact me'?'background:#262626':'')
   if(text==='Resume'){a.target='_blank';a.rel='noopener'}
   panel.append(a)
  }
  document.body.append(panel)
  panel.animate?.([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:160})
 }
 function watch(e){
  if(!mobile.matches)return
  if(panel){if(!panel.contains(e.target))close();return}
  const button=e.target.closest?.(selector)
  if(!button)return
  if(e.type==='touchend')lastTouch=performance.now()
  else if(performance.now()-lastTouch<500)return
  cv=cv||document.querySelector('a[href^="https://drive.google.com/"]')?.href||cv
  const open=[...button.closest('nav').querySelectorAll('a')].some(a=>a.offsetWidth&&a.textContent.trim())
  clearTimeout(timer)
  if(!open)timer=setTimeout(recover,420)
 }
 document.addEventListener('touchend',watch,{capture:true,passive:true})
 document.addEventListener('click',watch,true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 mobile.addEventListener('change',close)
 window.addEventListener('pagehide',close)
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
  location.assign(target.href)
 }, true)
})()
