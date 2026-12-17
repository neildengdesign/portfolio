;(() => {
 const script=document.currentScript
 const root=new URL('.',script.src)
 const current=location.pathname.slice(root.pathname.length).replace(/\/(index\.html)?$/,'')
 const isFur=current==='furday'
 const style=document.createElement('style')
 style.textContent=`
 .nd-more{width:100%;min-width:0;position:relative;box-sizing:border-box;color:#fff;font-family:Inter,sans-serif}
 .nd-more.nd-detail{margin:100px auto 0;max-width:1360px}
 body:has(.nd-detail){width:min(calc(100% - 80px),1360px)}
 @media(max-width:809px){body:has(.nd-detail){width:calc(100% - 32px)}.nd-host-parent{padding-inline:16px!important}}
 .nd-detail h2{font:500 40px/1.2 Inter,sans-serif;letter-spacing:-.05em;margin:0 0 56px}
 .nd-host>[data-framer-name=Title]~:not(.nd-more){display:none!important}
 .nd-host{height:auto!important;gap:56px!important}
 .nd-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;cursor:grab;touch-action:pan-x pan-y pinch-zoom}
 .nd-track::-webkit-scrollbar{display:none}
 .nd-track.dragging{scroll-snap-type:none;cursor:grabbing}
 .nd-track a{display:block;flex:0 0 calc((100% - 48px)/3);min-width:0;scroll-snap-align:start;text-decoration:none;color:white;user-select:none;-webkit-user-select:none;cursor:inherit}
 .nd-track a:focus-visible{outline:2px solid white;outline-offset:-3px}
 .nd-art{width:100%;aspect-ratio:1.245;display:grid;place-items:center;border-radius:16px;overflow:hidden;position:relative}
 .nd-art img{position:absolute;width:81.5%;height:82%;object-fit:contain;transition:transform .35s;pointer-events:none}
 .nd-art.nd-pet img{box-sizing:border-box;top:16%;left:33%;width:34%;height:68%;object-fit:cover;object-position:50% 0%;border:4px solid white;border-bottom:0;border-radius:10% 10% 0 0 / 6% 6% 0 0;box-shadow:0 4px 16px #7546001c}
 .nd-label{display:block;text-align:center;letter-spacing:-.03em;font:500 18px/1.35 Inter,sans-serif;margin-top:12px}
 .nd-controls{display:flex;justify-content:center;align-items:center;gap:16px;margin:24px 0 0}
 .nd-controls button{display:grid;place-items:center;background:#222;color:white;border:1px solid #383838;border-radius:50%;width:42px;height:42px;cursor:pointer;font:22px/1 Inter,sans-serif;padding:0}
 .nd-controls button:disabled{opacity:.36;cursor:default}
 .nd-controls span{font:14px Inter,sans-serif;color:#bbb}
 .nd-home{justify-content:center;gap:28px;margin-top:60px;border-top:1px solid #333;padding:32px 0 80px}
 @media(hover:hover){.nd-track a:hover img{transform:scale(1.045)}.nd-controls button:enabled:hover{background:#444}.nd-track a{cursor:pointer}}
 @media(max-width:1199px){.nd-track a{flex-basis:calc((100% - 24px)/2)}}
 @media(max-width:809px){.nd-host{gap:28px!important}.nd-track{gap:16px}.nd-track a{flex-basis:86%}.nd-label{font-size:16px}.nd-more.nd-detail{margin-top:60px}.nd-detail h2{font-size:26px;margin-bottom:28px}.nd-art.nd-pet img{border-width:3px 3px 0}}
 @media(prefers-reduced-motion:reduce){.nd-art img{transition:none}}`
 document.head.append(style)
 function controls(section){
  const track=section.querySelector('.nd-track'),[prev,next]=section.querySelectorAll('button')
  const count=section.querySelector('.nd-controls span')
  const step=()=>track.children[1].offsetLeft-track.children[0].offsetLeft
  const update=()=>{
   if(!track.clientWidth)return
   prev.disabled=track.scrollLeft<2
   next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2
   const first=Math.round(track.scrollLeft/step())+1
   const end=Math.min(4,first+Math.round(track.clientWidth/step())-1)
   count.textContent=(first===end?first:first+'–'+end)+' / 4'
  }
  const move=n=>track.scrollBy({left:n*step(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
  prev.onclick=()=>move(-1);next.onclick=()=>move(1)
  track.addEventListener('scroll',update,{passive:true})
  new ResizeObserver(update).observe(track)
  let down=null
  track.onpointerdown=e=>{
   if(e.pointerType!=='mouse'||e.button)return
   down={x:e.clientX,left:track.scrollLeft}
  }
  track.onpointermove=e=>{
   if(!down||!e.buttons||(!track.hasPointerCapture(e.pointerId)&&Math.abs(e.clientX-down.x)<5))return
   track.setPointerCapture(e.pointerId)
   track.classList.add('dragging')
   track.scrollLeft=down.left+down.x-e.clientX
  }
  track.onpointerleave=track.onpointercancel=track.onpointerup=()=>{
   down=null;track.classList.remove('dragging')
  }
 }
 async function init(){
  const html=await script.loadIndex()
  const doc=document.createElement('template')
  doc.innerHTML=html
  const items=[]
  for(const slug of ['scarlet/copy','sav-2','health','goal']){
   if(current===slug)continue
   const a=doc.content.querySelector('a[href="./'+slug+'"]')
   items.push([slug,a.textContent.trim(),new URL(a.querySelector('img').getAttribute('src').replace('assets/','assets/1024-'),root).href,a.querySelector('[data-framer-name="Image"]').style.backgroundColor.match(/rgb\([^)]+\)/)[0]])
  }
  if(!isFur){
   const card=(async()=>{
    for(const delay of [0,400,1500]){
     if(delay)await new Promise(resolve=>setTimeout(resolve,delay))
     try{return await script.loadCard()}catch{}
    }
    return null
   })()
   items.unshift(['furday','Furday: Pet Life & Friends',card,'linear-gradient(120deg,#fff5cd,#ffe998)'])
  }
  function mount(host){
   const block=document.createElement('div')
   block.className='nd-more'+(isFur?' nd-detail':'')
   block.innerHTML=(isFur?'<h2>View More Work</h2>':'')+'<div class="nd-track" role="region" aria-label="Other projects"></div><div class="nd-controls"><button aria-label="Previous projects">←</button><span></span><button aria-label="More projects">→</button></div>'
   for(const [slug,title,src,color] of items){
    const a=document.createElement('a')
    a.href=new URL(slug+'/?v=cards8',root);a.draggable=false
    a.innerHTML='<span class="nd-art"><img alt="" loading="lazy" draggable="false"></span><span class="nd-label"></span>'
    a.firstChild.style.background=color
    if(slug==='furday')a.firstChild.classList.add('nd-pet')
    if(slug==='furday')src.then(url=>{if(url)a.querySelector('img').src=url;else a.firstChild.textContent='Furday'})
    else a.querySelector('img').src=src
    a.lastChild.textContent=title
    block.querySelector('.nd-track').append(a)
   }
   if(isFur){
    host.before(block);host.classList.add('nd-home')
    host.innerHTML='<a href="../">Home</a><a href="../about/">About</a><a href="../contact/">Contact</a>'
   }else{host.parentElement.classList.add('nd-host-parent');host.classList.add('nd-host');host.append(block)}
   controls(block)
  }
  if(isFur)return mount(document.querySelector('footer'))
  function refresh(){
   for(const h of document.querySelectorAll('h2')){
    if(!/^view more work$/i.test(h.textContent.trim()))continue
    const host=h.closest('[data-framer-name="Content"]')
    if(host&&!host.querySelector('.nd-more'))mount(host)
   }
  }
  await new Promise(resolve=>setTimeout(resolve,850))
  refresh()
  new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true})
 }
 init().catch(e=>console.warn('Related projects unavailable',e.message))
})()
