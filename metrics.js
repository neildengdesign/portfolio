(()=>{
const id='G-RZ98K4DWQJ', pref='nd-metrics-v1'
let enabled=false,loaded=false,locked=true,last='',ui
const names={'/':'Home','/about':'About','/work':'Work','/contact':'Contact','/scarlet/copy':'Scarlet','/goal':'Goal','/health':'Health','/sav-2':'Sav','/furday':'Furday'}
function read(){try{return localStorage.getItem(pref)}catch{return null}}
let choice=read()
function tag(){(window.dataLayer ||= []).push(arguments)}
function path(){return location.pathname.replace(/index\.html$/,'').replace(/\/$/,'')||'/'}
function send(name){
 if(!enabled)return
 const p=locked?'/entry':path()
 if(!locked&&!Object.hasOwn(names,p))return
 if(name==='page_view'){if(last===p)return;last=p}
 tag('event',name,{send_to:id,page_location:location.origin+p,page_title:locked?'Password page':names[p],page_referrer:ref})
}
let ref=''
try{ref=new URL(document.referrer).origin+'/'}catch{}
function start(){
 if(choice!=='yes'||enabled)return
 enabled=true
 window['ga-disable-'+id]=false
 if(!loaded){
 loaded=true
 const source=new URLSearchParams(location.search).get('utm_source')
 const campaign=/^[a-z][a-z0-9_-]{0,31}$/i.test(source||'')?{campaign_source:source,campaign_medium:'referral',campaign_name:'portfolio'}:{}
 tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
 tag('js',new Date())
 tag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_update:false,cookie_expires:15552000,page_location:location.origin+(locked?'/entry':path()),page_referrer:ref,...campaign})
 const script=document.createElement('script')
 script.async=true;script.referrerPolicy='no-referrer'
 script.src='https://www.googletagmanager.com/gtag/js?id='+id
 document.head.append(script)
 }
 send('page_view')
}
function choose(v){
 choice=v
 try{localStorage.setItem(pref,v)}catch{}
 if(v==='yes')start()
 else{
 enabled=false;last='';window['ga-disable-'+id]=true
 for(const name of ['_ga','_ga_'+id.slice(2)])for(const domain of ['', '; Domain='+location.hostname])document.cookie=name+'=; Max-Age=0; Path=/'+domain
 }
 ui(false)
}
function mount(){
 const host=document.createElement('div')
 host.style.cssText='position:fixed;left:10px;bottom:max(8px,env(safe-area-inset-bottom));z-index:2147483646;max-width:calc(100vw - 20px)'
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>:host{font:13px/1.45 Arial,sans-serif;color:#eee;text-align:left}section{background:#242428;padding:14px;border:1px solid #45454c;border-radius:16px;max-width:345px;max-height:38vh;overflow:auto;box-shadow:0 6px 24px #0003}button{border:none;border-radius:30px;background:#eee;color:#222;font:inherit;cursor:pointer;padding:7px 17px;margin:10px 6px 0 0}#prefs{font-size:11px;padding:5px 10px;background:#242428df;color:#eee}a{color:inherit}</style>
 <button id="prefs">Privacy</button><section role="region" aria-label="Analytics preferences">May I use Google Analytics cookies for 6 months to measure visits, approximate location, device, referral source, time on pages, successful unlocks and link clicks? Your password is never sent to Analytics. Change your choice under Privacy. <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google privacy policy</a><br><button>Decline</button><button>Allow</button></section>`
 const [prefs,no,yes]=root.querySelectorAll('button')
 ui=open=>{prefs.hidden=open;root.querySelector('section').hidden=!open}
 prefs.onclick=()=>ui(true);no.onclick=()=>choose('no');yes.onclick=()=>choose('yes')
 ui(!choice);document.body.append(host)
 document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href]')
 if(!a)return
 if(/resume|résumé/i.test(a.textContent))send('resume_click')
 else if(['tel:','mailto:'].includes(a.protocol)||a.pathname.replace(/\/$/,'')==='/contact'||/contact me/i.test(a.textContent))send('contact_click')
 },true)
 window.addEventListener('storage',e=>{if(e.key===pref&&e.newValue!==choice)choose(e.newValue==='yes'?'yes':'no')})
 start()
}
window.ndMetrics=(unlocked,manual)=>{
 locked=!unlocked
 mount()
 send('page_view')
 if(manual)send('portfolio_unlock')
 if(unlocked)setInterval(()=>send('page_view'),600)
}
})()
