const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-BiRB-StO.js","assets/dist-adBqdqm4.js","assets/definitions-DtCSCS0p.js"])))=>i.map(i=>d[i]);
import{r as e}from"./dist-adBqdqm4.js";import{t}from"./definitions-DtCSCS0p.js";import{t as n}from"./preload-helper-7y9sWmk5.js";import{p as r}from"./backNavigation-CIIDZUcq.js";import{$ as i,$t as a,Bt as o,Ct as s,Ht as c,_ as l,en as u,ht as d,ln as f,lt as p,mt as m,nn as h,nt as g,tt as _,un as v,x as y,zt as b}from"./CallsContext-Da_wmBaA.js";function x(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return new Proxy({},{get(t,r){return(t,i,a)=>{let o=e.Capacitor.Plugins[n];o===void 0?a(Error(`Capacitor plugin ${n} not found`)):typeof o[r]==`function`?(async()=>{try{i(await o[r](t))}catch(e){a(e)}})():a(Error(`Method ${r} not found in Capacitor plugin ${n}`))}}})}})}function S(e){e.CapacitorUtils.Synapse=new Proxy({},{get(t,n){return e.cordova.plugins[n]}})}function C(e=!1){typeof window>`u`||(window.CapacitorUtils=window.CapacitorUtils||{},window.Capacitor!==void 0&&!e?x(window):window.cordova!==void 0&&S(window))}var w=e(`Filesystem`,{web:()=>n(()=>import(`./web-BiRB-StO.js`).then(e=>new e.FilesystemWeb),__vite__mapDeps([0,1,2]))});C();function T(e){return/[",\n\r]/.test(e)?`"${e.replace(/"/g,`""`)}"`:e}function E(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function D(e){let t=[`number,name,direction,sim,timestamp,duration,note,tag`];return[...e].sort((e,t)=>t.timestamp-e.timestamp).forEach(e=>{let n=e.name?l(e.name,e.number):``;t.push([e.number,n,e.direction,e.sim??``,new Date(e.timestamp).toISOString(),String(e.duration),e.note??``,e.tag??``].map(T).join(`,`))}),`\uFEFF${t.join(`
`)}`}function O(e){let t=[...e.calls].sort((e,t)=>t.timestamp-e.timestamp),n=e.contacts??[],i=e.scheduledCalls??[],a=Array.from(new Set((e.tags??[]).map(e=>e.trim()).filter(Boolean))),o=e.pointsHistory??[],s=typeof e.score==`number`&&Number.isFinite(e.score)?Math.max(0,Math.round(e.score)):y(o),c={schemaVersion:4,appVersion:r,exportedAt:new Date().toISOString(),calls:t,tags:a,contacts:n,settings:e.settings??{},streaks:e.streaks??{currentStreak:0,longestStreak:0,lastActiveDate:null,totalActiveDays:0},score:s,pointsHistory:o,badges:e.badges??[],contactMilestones:e.contactMilestones??[],scheduledCalls:i,favorites:e.favorites??[],dismissedMissedIds:e.dismissedMissedIds??[],mutedAlertKeys:e.mutedAlertKeys??[],wishTemplates:e.wishTemplates??{},sentWishes:e.sentWishes??[],snoozedQuietUntil:e.snoozedQuietUntil??{},reconnectProgress:e.reconnectProgress??{weekKey:``,contactedKeys:[]}};return JSON.stringify(c,null,2)}function k(e,t,n,r=`Call Analyzer - ETH Statement`){let a=[...e].sort((e,t)=>t.timestamp-e.timestamp),u=_(a),f=p(a,t),h=i(a,t),v=[...g(a)].sort((e,t)=>t.duration-e.duration).slice(0,10),y=s(new Date),x=new Date().toLocaleString(),S=h.map(e=>`<tr><td>${E(e.carrier)}</td><td>${e.count}</td><td>${E(d(e.duration))}</td><td>${E(o(e.spendEtb))}</td></tr>`).join(``),C=v.map(e=>`<tr><td>${E(l(e.name,e.number))}</td><td>${E(e.number)}</td><td>${e.count}</td><td>${E(d(e.duration))}</td></tr>`).join(``),w=a.slice(0,250).map(e=>`<tr><td>${E(l(e.name,e.number))}</td><td>${E(e.number)}</td><td>${E(e.direction)}</td><td>${E(e.sim?c(e.sim,n):`—`)}</td><td>${E(m(e.timestamp))} (${E(s(e.timestamp))} EC)</td><td>${E(d(e.duration))}</td><td>${E(e.direction===`outgoing`&&e.duration>0?o(b(e,t)):`—`)}</td><td>${E(e.tag??``)}</td></tr>`).join(``);return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${E(r)}</title>
<style>
  body { font-family: system-ui, -apple-system, 'Noto Sans Ethiopic', sans-serif; color: #0f172a; margin: 28px auto; max-width: 960px; padding: 0 16px; line-height: 1.5; }
  header { border-bottom: 2px solid #FF6A00; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
  h1 { margin: 0; font-size: 22px; color: #08246B; }
  h2 { font-size: 15px; color: #08246B; margin: 22px 0 8px; }
  .meta { font-size: 12px; color: #475569; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 18px; }
  .card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px; background: #f8fafc; }
  .card .k { font-size: 11px; color: #475569; text-transform: uppercase; }
  .card .v { font-size: 18px; font-weight: 700; color: #08246B; margin-top: 4px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 18px; }
  th, td { border-bottom: 1px solid #e2e8f0; padding: 7px 8px; text-align: left; }
  th { background: #f1f5f9; font-weight: 600; color: #08246B; }
  @media print { body { margin: 12px; } }
</style>
</head>
<body>
  <header>
    <div>
      <h1>${E(r)}</h1>
      <div class="meta">Generated ${E(x)} · ${E(y)} EC</div>
    </div>
    <div class="meta">Billing: ${E(t.billingMode)} · SIM 1: ${t.sim1RatePerMin} ETB/min · SIM 2: ${t.sim2RatePerMin} ETB/min</div>
  </header>
  <div class="grid">
    <div class="card"><div class="k">Total Calls</div><div class="v">${u.totalCalls}</div></div>
    <div class="card"><div class="k">Talk Time</div><div class="v">${E(d(u.totalDuration))}</div></div>
    <div class="card"><div class="k">Est. Airtime Spend</div><div class="v">${E(o(f))}</div></div>
    <div class="card"><div class="k">Missed Calls</div><div class="v">${u.missedCount}</div></div>
  </div>
  <h2>Carrier Breakdown</h2>
  <table><thead><tr><th>Carrier</th><th>Calls</th><th>Duration</th><th>Est. Spend</th></tr></thead><tbody>${S||`<tr><td colspan="4">No carrier records</td></tr>`}</tbody></table>
  <h2>Top Contacts by Talk Time</h2>
  <table><thead><tr><th>Contact</th><th>Number</th><th>Calls</th><th>Duration</th></tr></thead><tbody>${C||`<tr><td colspan="4">No contacts</td></tr>`}</tbody></table>
  <h2>Call Log (Latest ${Math.min(a.length,250)} of ${a.length})</h2>
  <table><thead><tr><th>Contact</th><th>Number</th><th>Direction</th><th>SIM</th><th>Time</th><th>Duration</th><th>Cost</th><th>Tag</th></tr></thead><tbody>${w||`<tr><td colspan="8">No calls logged</td></tr>`}</tbody></table>
</body>
</html>`}function A(e){let t=32768,n=``;for(let r=0;r<e.length;r+=t){let i=e.subarray(r,r+t);n+=String.fromCharCode(...i)}return btoa(n)}async function j(e,n,r,i,o=!0){let s=r.split(`;`)[0]?.trim()||`application/octet-stream`;if(h()&&n.byteLength>262144&&a())try{let t=await f({filename:e,mimeType:s,bytes:n,shareTitle:i||e,openShare:o});if(t?.saved||t?.shared)return`native`}catch{}let c=h()?A(n):``;if(h()&&u())try{let t=await v({filename:e,mimeType:s,base64Data:c,shareTitle:i||e,openShare:o});if(t?.saved||t?.shared)return`native`}catch{}if(h())try{return await w.writeFile({path:`Call Analyzer - ETH/${e}`,data:c||A(n),directory:t.Documents,recursive:!0}),`native`}catch{}if(h()&&typeof navigator<`u`&&typeof navigator.share==`function`)try{let t=new Uint8Array(n.byteLength);t.set(n);let r=new File([t.buffer],e,{type:s});if(typeof navigator.canShare==`function`&&navigator.canShare({files:[r]}))return await navigator.share({files:[r],title:i||e}),`shared`}catch(e){if(e?.name===`AbortError`)return`shared`}if(h())throw Error(`Could not write file to Android device storage.`);let l=new Uint8Array(n.byteLength);l.set(n);let d=new Blob([l.buffer],{type:r}),p=URL.createObjectURL(d),m=document.createElement(`a`);return m.href=p,m.download=e,m.rel=`noopener`,m.style.display=`none`,document.body.appendChild(m),m.click(),document.body.removeChild(m),window.setTimeout(()=>{URL.revokeObjectURL(p)},6e4),`downloaded`}async function M(e,t,n,r){return j(e,new TextEncoder().encode(t),n,r||e)}function N(e){let t=(e.name||e.number||`Contact`).trim(),n=(e.number||``).trim(),r=[`BEGIN:VCARD`,`VERSION:3.0`,`FN:${t}`,`N:${t};;;;`];return n&&r.push(`TEL;TYPE=CELL:${n}`),e.email?.trim()&&r.push(`EMAIL;TYPE=INTERNET:${e.email.trim()}`),e.tag?.trim()&&r.push(`CATEGORIES:${e.tag.trim()}`),e.note?.trim()&&r.push(`NOTE:${e.note.trim().replace(/\r?\n/g,` `)}`),r.push(`END:VCARD`),r.join(`\r
`)}async function P(e){let t=(e.name||e.number||`Contact`).trim(),n=N(e),r=`${t.toLowerCase().replace(/[^a-z0-9_-]+/g,`-`).replace(/^-+|-+$/g,``)||`contact`}.vcf`,i=new TextEncoder().encode(n),a=[t,e.number?.trim(),e.email?.trim(),e.tag?.trim()?`Tag: ${e.tag.trim()}`:``].filter(Boolean).join(`
`);if(h()&&u())try{let e=await v({filename:r,mimeType:`text/vcard`,base64Data:A(i),shareTitle:`Share ${t}`});if(e?.saved||e?.shared)return`native`}catch{}if(typeof navigator<`u`&&typeof navigator.share==`function`)try{let e=new Uint8Array(i.byteLength);e.set(i);let n=new File([e.buffer],r,{type:`text/vcard`});return typeof navigator.canShare==`function`&&navigator.canShare({files:[n]})?(await navigator.share({files:[n],title:t,text:a}),`shared`):(await navigator.share({title:t,text:a}),`shared`)}catch(e){if(e?.name===`AbortError`)return`shared`}try{return await navigator.clipboard.writeText(a),`copied`}catch{return await j(r,i,`text/vcard;charset=utf-8`,`Share ${t}`),`native`}}export{j as a,M as i,D as n,P as o,k as r,w as s,O as t};