/* Board: right-click a screen to copy it as an image (or download a PNG). */
(function(){
if(new URLSearchParams(location.search).get('frame'))return;
const css=`.bf-ctx{position:fixed;z-index:9999;min-width:200px;padding:6px;border-radius:14px;background:#fff;box-shadow:0 12px 32px rgba(29,37,103,.18),0 0 0 1px rgba(29,37,103,.08);font:600 14px var(--pg,system-ui);color:#1d2567;animation:bfctx .14s cubic-bezier(.23,1,.32,1)}
.bf-ctx button{display:flex;align-items:center;gap:10px;width:100%;height:38px;padding:0 12px;border-radius:9px;text-align:left;font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.bf-ctx button:hover{background:#f4f1ec}
@keyframes bfctx{from{opacity:0;transform:scale(.97)}}
.bf-snack{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:9999;padding:12px 18px;border-radius:999px;background:#1d2567;color:#f4f1ec;font:600 14px var(--pg,system-ui);animation:bfctx .2s cubic-bezier(.23,1,.32,1)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let menu=null;const close=()=>{if(menu){menu.remove();menu=null}};
const snack=m=>{const s=document.createElement('div');s.className='bf-snack';s.textContent=m;document.body.appendChild(s);setTimeout(()=>s.remove(),1800)};
function shot(card){const f=card.querySelector('iframe');if(!f)return Promise.reject(new Error('no frame'));
 const w=f.contentWindow,d=f.contentDocument,node=d&&d.querySelector('#app');
 if(!w||!node||!w.modernScreenshot)return Promise.reject(new Error('Screen is still loading'));
 return (d.fonts?d.fonts.ready:Promise.resolve()).then(()=>w.modernScreenshot.domToBlob(node,{scale:3,type:'image/png',fetch:{requestInit:{mode:'cors'}}}))}
function name(card){return 'breast-friends-'+(card.dataset.f||'screen')+'.png'}
document.addEventListener('contextmenu',e=>{const card=e.target.closest&&e.target.closest('.fr');if(!card)return;e.preventDefault();close();
 menu=document.createElement('div');menu.className='bf-ctx';menu.setAttribute('role','menu');
 menu.innerHTML=`<button role="menuitem" data-k="copy">Copy as image</button><button role="menuitem" data-k="dl">Download PNG</button>`;
 document.body.appendChild(menu);const r=menu.getBoundingClientRect();
 menu.style.left=Math.min(e.clientX,innerWidth-r.width-8)+'px';menu.style.top=Math.min(e.clientY,innerHeight-r.height-8)+'px';
 menu.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const k=b.dataset.k;close();
  if(k==='copy'){try{const item=new ClipboardItem({'image/png':shot(card)});navigator.clipboard.write([item]).then(()=>snack('Copied as image'),err=>snack('Couldn’t copy: '+err.message))}catch(err){snack('Couldn’t copy: '+err.message)}}
  else shot(card).then(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name(card);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);snack('Downloaded')},err=>snack(err.message))}});
addEventListener('click',e=>{if(menu&&!menu.contains(e.target))close()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('scroll',close,true);
})();
