/* Breast Friends — onboarding (from Figma "Onboarding · draft", node 207:2).
   Drop-in: extends STR, V, ACT, PRESETS and GROUPS from index.html. */
(function(){
/* ---------- copy ---------- */
Object.assign(STR.en,{
 obHead:'Learn more about mammogram through real stories.',obStart:'Get started',skip:'Skip',cont:'Continue',build:'Build my playlist',noSay:'Prefer not to say',
 obAgeQ:'How old are you?',obAgeH:'We’ll show the stories and next steps that fit where you are.',
 age0:'Under 30',age0s:'Learn the basics',age1:'30–39',age1s:'Know your risk',age2:'40–49',age2s:'Time to start screening',age3:'50 or older',age3s:'Keep it every 2 years',
 obFamQ:'Has anyone in your family had breast or ovarian cancer?',obFamH:'Family history can change when screening should start. You can always change this later.',
 fam0:'Yes: immediate family',fam0s:'Mother, sister, daughter, etc',fam1:'Yes: extended family',fam1s:'Grandmother, aunt, cousin, etc',fam2:'No',fam3:'I’m not sure',
 obLastQ:'Have you had a mammogram before?',obLastH:'A mammogram is a quick X-ray of your breasts that checks for early signs of cancer.',
 last0:'Never',last0s:'We’ll walk you through the first one',last1:'In the last 2 years',last1s:'You’re on track',last2:'More than 2 years ago',last2s:'It may be time again',last3:'I’m not sure',
 obPayQ:'How would you pay for a mammogram?',obPayH:'This helps us point you to free or low-cost options near you.',
 pay0:'I have my own insurance',pay1:'Medi-Cal or Medicare',pay2:'No insurance',pay2s:'Free screenings may be available',pay3:'I’m not sure',
 obTopQ:'What do you want to know first?',obTopH:'Pick any. We’ll start your playlist with these.',
 top0:'What is a mammogram?',top1:'Why do I need a mammogram?',top2:'What happens, step by step',top3:'Does it hurt?',top4:'How long does it take?',top5:'How much does it cost?',top6:'Where can I get one?',
 obDone:'Your playlist is ready',building:'Building your playlist',
 whoQ:'Who are you learning for?',whoH:'Learn for yourself, or for someone you want to help.',who0:'Myself',who0s:'Learn what to expect',who1:'Someone I care about',who1s:'Help them get screened',relQ:'Who are they to you?',namePh:'Their name (optional)',
 obAgeQ_o:p=>`How old is ${p}?`,obAgeH_o:'We’ll show stories and steps that fit where they are.',noSay_o:'I’m not sure',
 obFamQ_o:'Has anyone in their family had breast or ovarian cancer?',obFamH_o:'Your best guess is fine. You can change this later.',
 obLastQ_o:p=>`Has ${p} had a mammogram before?`,last0s_o:'We’ll help you walk them through the first one',last1s_o:'They’re on track',
 obPayQ_o:p=>`How would ${p} pay for a mammogram?`,pay0_o:'They have their own insurance',
 obTopQ_o:p=>`What would help ${p} most?`,building_o:p=>`Building a playlist for ${p}`});
Object.assign(STR.es,{
 obHead:'Aprende sobre la mamografía con historias reales.',obStart:'Comenzar',skip:'Omitir',cont:'Continuar',build:'Crear mi lista',noSay:'Prefiero no decirlo',
 obAgeQ:'¿Cuántos años tienes?',obAgeH:'Te mostraremos historias y pasos que van contigo.',
 age0:'Menos de 30',age0s:'Lo básico',age1:'30–39',age1s:'Conoce tu riesgo',age2:'40–49',age2s:'Hora de empezar',age3:'50 o más',age3s:'Cada 2 años',
 obFamQ:'¿Alguien en tu familia ha tenido cáncer de mama o de ovario?',obFamH:'Los antecedentes familiares pueden cambiar cuándo empezar. Puedes cambiar esto después.',
 fam0:'Sí: familia directa',fam0s:'Madre, hermana, hija, etc.',fam1:'Sí: otros familiares',fam1s:'Abuela, tía, prima, etc.',fam2:'No',fam3:'No estoy segura',
 obLastQ:'¿Te has hecho una mamografía?',obLastH:'Una mamografía es una radiografía rápida de los senos que busca señales tempranas de cáncer.',
 last0:'Nunca',last0s:'Te guiamos en la primera',last1:'En los últimos 2 años',last1s:'Vas bien',last2:'Hace más de 2 años',last2s:'Puede ser hora otra vez',last3:'No estoy segura',
 obPayQ:'¿Cómo pagarías una mamografía?',obPayH:'Así te mostramos opciones gratis o de bajo costo cerca de ti.',
 pay0:'Tengo mi propio seguro',pay1:'Medi-Cal o Medicare',pay2:'Sin seguro',pay2s:'Puede haber mamografías gratis',pay3:'No estoy segura',
 obTopQ:'¿Qué quieres saber primero?',obTopH:'Elige las que quieras. Tu lista empieza con estas.',
 top0:'¿Qué es una mamografía?',top1:'¿Por qué necesito una?',top2:'Qué pasa, paso a paso',top3:'¿Duele?',top4:'¿Cuánto tarda?',top5:'¿Cuánto cuesta?',top6:'¿Dónde me la hago?',
 obDone:'Tu lista está lista',building:'Creando tu lista',
 whoQ:'¿Para quién estás aprendiendo?',whoH:'Aprende para ti o para alguien a quien quieres ayudar.',who0:'Para mí',who0s:'Saber qué esperar',who1:'Alguien que quiero',who1s:'Ayudar a alguien a hacerse la prueba',relQ:'¿Quién es para ti?',namePh:'Su nombre (opcional)',
 obAgeQ_o:p=>`¿Cuántos años tiene ${p}?`,obAgeH_o:'Te mostraremos historias y pasos según su etapa.',noSay_o:'No estoy segura',
 obFamQ_o:'¿Alguien en su familia ha tenido cáncer de mama o de ovario?',obFamH_o:'Con lo que sepas basta. Puedes cambiarlo después.',
 obLastQ_o:p=>`¿${p.charAt(0).toUpperCase()+p.slice(1)} se ha hecho una mamografía?`,last0s_o:'Te ayudamos a acompañar en la primera',last1s_o:'Va bien',
 obPayQ_o:p=>`¿Cómo pagaría ${p} una mamografía?`,pay0_o:'Tiene su propio seguro',
 obTopQ_o:p=>`¿Qué le ayudaría más a ${p}?`,building_o:p=>`Creando una lista para ${p}`});

/* ---------- styles (Figma values, Pangram) ---------- */
const css=`
.ob{position:absolute;inset:0;background:var(--sand);font-family:var(--pg)}
.ob-hero{position:absolute;left:0;top:0;width:390px;height:400px;background:var(--nightfall);overflow:hidden;display:block}
.ob-fall{transform-box:fill-box;transform-origin:50% 50%;animation:obgrow .9s cubic-bezier(.34,1.45,.64,1) both}
.ob-float{transform-box:fill-box;transform-origin:50% 50%;animation:obfloat var(--d) ease-in-out var(--fd) infinite alternate}
.ob-s1{animation-delay:.05s;--d:5.2s;--fd:.6s;--fx:6px;--fy:-8px;--fr:-3deg}
.ob-s2{animation-delay:.16s;--d:4.4s;--fd:.8s;--fx:-5px;--fy:-6px;--fr:4deg}
.ob-s3{animation-delay:.27s;--d:6s;--fd:1s;--fx:-7px;--fy:7px;--fr:5deg}
.ob-s1 .ob-float{--d:5.2s;--fd:.6s;--fx:6px;--fy:-8px;--fr:-3deg}.ob-s2 .ob-float{--d:4.4s;--fd:.8s;--fx:-5px;--fy:-6px;--fr:4deg}.ob-s3 .ob-float{--d:6s;--fd:1s;--fx:-7px;--fy:7px;--fr:5deg}
@keyframes obgrow{from{opacity:0;transform:scale(.55)}}
@keyframes obfloat{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--fx),var(--fy)) rotate(var(--fr))}}
.ob-brand{position:absolute;left:24px;top:72px;font-size:20px;font-weight:700;color:var(--sand);letter-spacing:-.2px}
.ob-globe{position:absolute;left:322px;top:62px;width:44px;height:44px;border-radius:26px;background:#fc95be;display:flex;align-items:center;justify-content:center}
.ob-big{position:absolute;left:24px;top:428px;width:342px;font-size:32px;font-weight:700;line-height:1.1;letter-spacing:-.32px;color:var(--nightfall)}
.ob-top{position:absolute;left:0;right:0;top:62px;height:28px}
.ob-back{position:absolute;left:16px;top:0;width:28px;height:28px}
.ob-back::after{content:"";position:absolute;inset:-8px}
.ob-prog{position:absolute;left:120px;top:11px;width:150px;height:6px;display:flex;gap:4px}
.ob-prog i{flex:1;height:6px;border-radius:3px;background:rgba(29,37,103,.15);transition:background .3s}
.ob-prog i.on{background:var(--nightfall)}
.ob-skip{position:absolute;right:20px;top:4px;font-size:15px;font-weight:600;color:rgba(29,37,103,.55)}
.ob-q{position:absolute;left:20px;top:124px;width:350px}
.ob-q h1{font-size:30px;font-weight:700;line-height:1.12;letter-spacing:-.3px;color:var(--nightfall)}
.ob-q p{margin-top:12px;width:340px;font-size:16px;font-weight:500;line-height:1.4;color:var(--ink-slate)}
.ob-opts{position:absolute;left:16px;width:358px;display:flex;flex-direction:column;gap:10px}
.ob-opts.tight{gap:8px}
.ob-opt{display:flex;align-items:center;gap:12px;width:100%;padding:19px 18px 19px 20px;background:var(--pearl);border-radius:20px;transition:transform .16s ease}
.ob-opt.has-sub{padding-top:15px;padding-bottom:15px}
.ob-opts.tight .ob-opt{padding-top:16px;padding-bottom:16px}
.ob-opt:active{transform:scale(.98)}
.ob-opt .t{flex:1;min-width:0}
.ob-opt b{display:block;font-size:17px;font-weight:600;line-height:1.25;letter-spacing:-.085px;color:var(--nightfall)}
.ob-opt small{display:block;margin-top:3px;font-size:14px;font-weight:500;line-height:1.25;color:var(--ink-slate)}
.ob-ck{width:26px;height:26px;flex:none}
.ob-grid{position:absolute;left:16px;top:242px;width:358px;display:grid;grid-template-columns:175px 175px;gap:8px}
.ob-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;text-align:left;width:175px;height:175px;border-radius:24px;overflow:hidden;padding:18px 16px;background-size:175px 175px;transition:transform .16s ease}
.ob-tile:active{transform:scale(.97)}
.ob-tile b{display:block;width:150px;font-size:26px;font-weight:700;line-height:1.1;letter-spacing:-.26px}
.ob{overflow:hidden}
.ob-body{position:absolute;inset:0;pointer-events:none}
.ob-body>*{pointer-events:auto}
.ob-body.in-r{animation:obinR .42s var(--ease) both}.ob-body.in-l{animation:obinL .42s var(--ease) both}
.ob-body.out-l{animation:oboutL .32s var(--ease) both;pointer-events:none}.ob-body.out-r{animation:oboutR .32s var(--ease) both;pointer-events:none}
.ob-body.out-l>*,.ob-body.out-r>*{pointer-events:none}
@keyframes obinR{from{transform:translateX(60px);opacity:0}}@keyframes obinL{from{transform:translateX(-60px);opacity:0}}
@keyframes oboutL{to{transform:translateX(-60px);opacity:0}}@keyframes oboutR{to{transform:translateX(60px);opacity:0}}
.ob-build{display:block}
.ob-spin{position:absolute;left:161px;top:343px;width:69px;height:68px;animation:obpop .5s cubic-bezier(.23,1,.32,1) both}
.ob-spin svg{display:block;animation:obspin 1.6s cubic-bezier(.77,0,.175,1) .25s infinite;transform-origin:50% 50%}
@keyframes obspin{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(.86)}100%{transform:rotate(360deg) scale(1)}}
@keyframes obpop{from{opacity:0;transform:scale(.9)}}
.ob-load{position:absolute;left:94px;top:427px;width:201px;font-size:24px;font-weight:600;line-height:1.125;text-align:center;letter-spacing:-.24px;color:var(--nightfall);
 background:linear-gradient(100deg,#1d2567 0%,#1d2567 38%,#9faff8 50%,#1d2567 62%,#1d2567 100%) 0 0/250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
 animation:obpop .5s cubic-bezier(.23,1,.32,1) .08s both,obshine 1.8s linear .4s infinite}
@keyframes obshine{from{background-position:100% 0}to{background-position:-50% 0}}
.layer.ob-fade{animation:obfade .3s cubic-bezier(.23,1,.32,1)}
@keyframes obfade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.ob-spin svg{animation:none!important}.ob-load{animation:none!important;-webkit-text-fill-color:currentColor;background:none}}
.ob-rel{position:absolute;left:16px;width:358px;animation:obrel .36s cubic-bezier(.23,1,.32,1) both}
.ob-rel.still{animation:none}
@keyframes obrel{from{opacity:0;transform:translateY(10px)}}
.ob-rel p{font-size:15px;font-weight:600;color:var(--nightfall);margin:0 4px 10px}
.ob-chips{display:flex;flex-wrap:wrap;gap:8px}
.ob-chip{height:40px;padding:0 16px;border-radius:999px;background:var(--pearl);font-size:15px;font-weight:600;color:var(--nightfall);transition:background-color .18s ease,color .18s ease,transform .16s ease}
.ob-chip:active{transform:scale(.96)}
.ob-chip[aria-checked="true"]{background:var(--nightfall);color:var(--sand)}
.ob-name{display:flex;align-items:center;height:52px;margin-top:12px;padding:0 18px;border-radius:999px;background:var(--pearl)}
.ob-name input{flex:1;min-width:0;border:0;background:none;font:500 16px var(--pg);color:var(--nightfall);outline:none}
.ob-name input::placeholder{color:rgba(107,111,146,.8)}
.ob-dash{display:inline-block;width:.34em;height:.1em;margin:0 .16em;border-radius:.05em;background:currentColor;vertical-align:.32em}
.ob-tile span{display:block;width:110px;margin-top:6px;font-size:13px;font-weight:600;line-height:1.2;letter-spacing:.52px;opacity:.85}
.ob-tile b{max-width:118px}
.ob-tile .ob-ck{position:absolute;left:137px;top:14px}
.ob-cta{position:absolute;left:16px;width:358px;height:56px;border-radius:999px;background:var(--nightfall);color:var(--sand);font-size:17px;font-weight:600;text-align:center;transition:transform .16s ease,opacity .2s}
.ob-cta:active{transform:scale(.98)}
.ob-cta[disabled]{opacity:.35;pointer-events:none}
.ob-cta.ghost{background:none;color:var(--nightfall)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- icons ---------- */
const CK_ON='<svg class="ob-ck" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="#1D2567"/><path d="M7.5 13.5l3.6 3.6L18.5 9.6" stroke="#F4F1EC" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CK_OFF='<svg class="ob-ck" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.75" fill="none" stroke="#1D2567" stroke-opacity=".22" stroke-width="2.5"/></svg>';
const CK_TILE='<svg class="ob-ck" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" fill="#1D2567"/><circle cx="13" cy="13" r="12.25" fill="none" stroke="#F4F1EC" stroke-width="1.5"/><path d="M7.5 13.5l3.6 3.6L18.5 9.6" stroke="#F4F1EC" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const QUAD='<svg viewBox="67 0 68.8 68" width="69" height="68"><g fill="#E56296"><circle cx="85.35" cy="18.35" r="18.35"/><circle cx="117.45" cy="18.35" r="18.35"/><circle cx="85.35" cy="49.65" r="18.35"/><circle cx="117.45" cy="49.65" r="18.35"/></g></svg>';
const HERO='<svg class="ob-hero" viewBox="0 0 390 400" aria-hidden="true"><g class="ob-fall ob-s1"><g class="ob-float"><path d="M35.7723 256.65C75.0272 271.842 111.899 271.109 118.128 255.013C124.357 238.918 97.5844 213.554 58.3295 198.363C19.0746 183.171 -17.7973 183.904 -24.0263 200C-30.2553 216.096 -3.48258 241.459 35.7723 256.65Z" fill="#9AB0FE"/><path d="M18.4038 301.531C57.6586 316.722 94.5306 315.989 100.76 299.894C106.989 283.798 80.2159 258.434 40.961 243.243C1.70611 228.051 -35.1659 228.784 -41.3949 244.88C-47.6239 260.976 -20.8511 286.339 18.4038 301.531Z" fill="#9AB0FE"/><path d="M1.0352 346.411C40.2901 361.603 77.162 360.87 83.3911 344.774C89.6201 328.678 62.8473 303.315 23.5924 288.123C-15.6625 272.932 -52.5344 273.665 -58.7634 289.76C-64.9924 305.856 -38.2197 331.22 1.0352 346.411Z" fill="#9AB0FE"/></g></g><g class="ob-fall ob-s2"><g class="ob-float"><path d="M322.277 333.792L322.277 333.79C322.277 321.204 312.074 311 299.487 311L240.79 311C228.204 311 218 321.204 218 333.79L218 333.792C218 346.379 228.204 356.583 240.79 356.583L299.487 356.583C312.074 356.583 322.277 346.379 322.277 333.792Z" fill="#D8EFFB"/><path d="M322.277 376.681L322.277 376.68C322.277 364.093 312.074 353.889 299.487 353.889L240.79 353.889C228.204 353.889 218 364.093 218 376.68L218 376.681C218 389.268 228.204 399.472 240.79 399.472L299.487 399.472C312.074 399.472 322.277 389.268 322.277 376.681Z" fill="#D8EFFB"/></g></g><g class="ob-fall ob-s3"><g class="ob-float"><path d="M339.518 219.716C356.391 216.049 367.097 199.399 363.431 182.525C359.765 165.652 343.114 154.946 326.241 158.613C309.368 162.279 298.662 178.93 302.328 195.803C305.994 212.676 322.645 223.382 339.518 219.716Z" fill="#EFF1B6"/><path d="M392.976 208.1C409.849 204.433 420.555 187.783 416.888 170.909C413.222 154.036 396.571 143.33 379.698 146.997C362.825 150.663 352.119 167.314 355.785 184.187C359.452 201.06 376.102 211.766 392.976 208.1Z" fill="#EFF1B6"/><path d="M350.844 271.838C367.717 268.171 378.423 251.521 374.757 234.648C371.09 217.775 354.44 207.068 337.567 210.735C320.694 214.401 309.987 231.052 313.654 247.925C317.32 264.798 333.971 275.504 350.844 271.838Z" fill="#EFF1B6"/><path d="M404.301 260.222C421.175 256.555 431.881 239.905 428.214 223.032C424.548 206.159 407.897 195.452 391.024 199.119C374.151 202.785 363.445 219.436 367.111 236.309C370.778 253.182 387.428 263.888 404.301 260.222Z" fill="#EFF1B6"/></g></g></svg>';

/* ---------- steps ---------- */
// keys: age, fam, last, pay (single) · top (multi)
const STEPS=[null,
 {k:'age',q:'obAgeQ',h:'obAgeH'},
 {k:'fam',q:'obFamQ',h:'obFamH',opts:[['fam0','fam0s'],['fam1','fam1s'],['fam2'],['fam3']],y:332},
 {k:'last',q:'obLastQ',h:'obLastH',opts:[['last0','last0s'],['last1','last1s'],['last2','last2s'],['last3']],y:276},
 {k:'pay',q:'obPayQ',h:'obPayH',opts:[['pay0'],['pay1'],['pay2','pay2s'],['pay3']],y:276},
 {k:'top',q:'obTopQ',h:'obTopH',opts:[['top0'],['top1'],['top2'],['top3'],['top4'],['top5'],['top6']],y:250,multi:true}];
const TILES=[['age0','#1d2567'],['age1','#1d2567'],['age2','#1b2569'],['age3','#f4f1ec']];
const A=()=>S.ans||(S.ans={top:[]});
/* who the person is learning for: themselves, or someone they care about */
const RELS=[['mom',{en:'Mom',es:'Mamá'},{en:'your mom',es:'tu mamá'}],['grandma',{en:'Grandma',es:'Abuela'},{en:'your grandma',es:'tu abuela'}],['sister',{en:'Sister',es:'Hermana'},{en:'your sister',es:'tu hermana'}],
 ['aunt',{en:'Aunt',es:'Tía'},{en:'your aunt',es:'tu tía'}],['friend',{en:'Friend',es:'Amiga'},{en:'your friend',es:'tu amiga'}],['partner',{en:'Partner',es:'Pareja'},{en:'your partner',es:'tu pareja'}],['other',{en:'Someone else',es:'Otra persona'},{en:'this person',es:'esta persona'}]];
window.BFrel=a=>{a=a||{};if(a.who!=='other')return null;const r=RELS.find(x=>x[0]===a.rel)||RELS[6],nm=(a.name||'').trim();
 return{label:nm||(r[0]==='other'?L({en:'This person',es:'Esta persona'}):L(r[1])),phrase:nm||L(r[2])}};
const other=()=>A().who==='other';
/* translated copy that switches to "she/her" when learning for someone else */
const tq=(k,...x)=>{const o=k+'_o';if(other()&&STR.en[o]!==undefined){const v=STR[S.lang][o]??STR.en[o];return typeof v==='function'?v(BFrel(A()).phrase):v}return t(k,...x)};
const W=7,ORDER=[0,W,1,2,3,4,5];
// people under 30 skip the "last mammogram" question
const skipStep=n=>n===3&&A().age==='age0';
function nextOf(n){let i=ORDER.indexOf(n)+1;while(i<ORDER.length&&skipStep(ORDER[i]))i++;return ORDER[i]??6}
function prevOf(n){let i=ORDER.indexOf(n)-1;while(i>0&&skipStep(ORDER[i]))i--;return ORDER[Math.max(i,0)]}

function header(n){const pos=ORDER.indexOf(n),tot=ORDER.length-1;return `<div class="ob-top"><button class="ob-back" data-a="obback" aria-label="${t('back')}">${img('ic-back-navy.svg',28)}</button>
 <div class="ob-prog" role="progressbar" aria-valuemin="1" aria-valuemax="${tot}" aria-valuenow="${pos}">${Array.from({length:tot},(_,i)=>`<i class="${i<pos?'on':''}"></i>`).join('')}</div>
 <button class="ob-skip" data-a="obskip">${t('skip')}</button></div>`}
function question(s){return `<div class="ob-q"><h1>${tq(s.q)}</h1><p>${tq(s.h)}</p></div>`}

V.onboard=function(){const n=S.ob||0,a=A();
 if(n===0)return `<div class="ob">${HERO}<div class="ob-brand">Breast Friends</div>
  <button class="ob-globe" data-a="sheet:language" aria-label="${t('globe')}">${img('ic-globe-28.svg',28)}</button>
  <h1 class="ob-big">${t('obHead')}</h1><button class="ob-cta press" style="top:740px" data-a="obnext">${t('obStart')}</button></div>`;
 if(n===6)return `<div class="ob ob-build" role="status" aria-live="polite"><div class="ob-spin" aria-hidden="true">${QUAD}</div><h1 class="ob-load">${tq('building')}</h1></div>`;
 if(n===W){const oth=a.who==='other',anim=S.relAnim;S.relAnim=false;
  const tile=(k,i,img,ink)=>{const on=a.who===k;return `<button class="ob-tile" role="radio" aria-checked="${on}" data-a="obpick:who:${k}" style="background-image:url(assets/ob-age${img}.svg);color:${ink}"><b style="font-size:22px">${t(i)}</b><span>${t(i+'s')}</span>${on?CK_TILE:''}</button>`};
  return `<div class="ob"><div class="ob-body"><div class="ob-q"><h1>${t('whoQ')}</h1><p>${t('whoH')}</p></div>
  <div class="ob-grid" role="radiogroup" aria-label="${t('whoQ')}">${tile('me','who0',1,'#1d2567')}${tile('other','who1',2,'#1b2569')}</div>
  ${oth?`<div class="ob-rel${anim?'':' still'}"><p id="ob-relq">${t('relQ')}</p><div class="ob-chips" role="radiogroup" aria-labelledby="ob-relq">${RELS.map(([k,l])=>`<button class="ob-chip" role="radio" aria-checked="${a.rel===k}" data-a="obpick:rel:${k}">${L(l)}</button>`).join('')}</div>
   <label class="ob-name"><input id="ob-nm" maxlength="24" autocomplete="off" placeholder="${t('namePh')}" value="${esc(a.name||'')}" aria-label="${t('namePh')}"></label></div>`:''}</div>${header(W)}
  <button class="ob-cta" style="top:740px" data-a="obnext" ${a.who==='me'||(oth&&a.rel)?'':'disabled'}>${t('cont')}</button></div>`}
 const s=STEPS[n];
 if(n===1)return `<div class="ob"><div class="ob-body">${question(s)}
  <div class="ob-grid" role="radiogroup" aria-label="${tq('obAgeQ')}">${TILES.map(([k,ink],i)=>{const on=a.age===k;return `<button class="ob-tile" role="radio" aria-checked="${on}" data-a="obpick:age:${k}" style="background-image:url(assets/ob-age${i}.svg);color:${ink}"><b>${t(k).replace('–','<i class="ob-dash"></i>')}</b><span>${t(k+'s')}</span>${on?CK_TILE:''}</button>`}).join('')}</div></div>${header(1)}
  <button class="ob-cta" style="top:712px" data-a="obnext" ${a.age?'':'disabled'}>${t('cont')}</button>
  <button class="ob-cta ghost" style="top:768px" data-a="obnosay">${tq('noSay')}</button></div>`;
 const has=k=>s.multi?a.top.includes(k):a[s.k]===k,ready=s.multi?a.top.length>0:!!a[s.k];
 return `<div class="ob"><div class="ob-body">${question(s)}
  <div class="ob-opts${s.multi?' tight':''}" style="top:${s.y}px" role="${s.multi?'group':'radiogroup'}" aria-label="${tq(s.q)}">
  ${s.opts.map(([k,sub])=>{const on=has(k);return `<button class="ob-opt${sub?' has-sub':''}" role="${s.multi?'checkbox':'radio'}" aria-checked="${on}" data-a="obpick:${s.k}:${k}"><span class="t"><b>${tq(k)}</b>${sub?`<small>${tq(sub)}</small>`:''}</span>${on?CK_ON:CK_OFF}</button>`}).join('')}
  </div></div>${header(n)}<button class="ob-cta" style="top:740px" data-a="obnext" ${ready?'':'disabled'}>${t(n===5?'build':'cont')}</button></div>`};

/* fit the question layout: keep options below the helper text in every language */
function fit(root){root=root||(app&&app.querySelector('.ob-body:not(.out-l):not(.out-r)'));if(!root)return;const q=root.querySelector('.ob-q'),o=root.querySelector('.ob-opts,.ob-grid');if(!q||!o)return;
 const need=q.offsetTop+q.offsetHeight+24;if(o.offsetTop<need)o.style.top=need+'px';const r=root.querySelector('.ob-rel');if(r)r.style.top=(o.offsetTop+o.offsetHeight+24)+'px'}

/* question → question: header and button stay put; only the body slides */
function step(n,dir){const from=S.ob||0;S.ob=n;const ob=app.querySelector('.ob');
 const old=ob&&ob.querySelector('.ob-body:not(.out-l):not(.out-r)');
 if(!from||!n||!old){render('push');return}
 const tmp=document.createElement('div');tmp.innerHTML=V.onboard();const nob=tmp.firstElementChild;
 const segs=ob.querySelectorAll('.ob-prog i');nob.querySelectorAll('.ob-prog i').forEach((x,i)=>{segs[i].className=x.className});ob.querySelector('.ob-prog').setAttribute('aria-valuenow',n);
 ob.querySelectorAll('.ob-cta').forEach(c=>c.remove());nob.querySelectorAll('.ob-cta').forEach(c=>ob.appendChild(c));
 const nb=nob.querySelector('.ob-body');old.classList.add(dir>0?'out-l':'out-r');nb.classList.add(dir>0?'in-r':'in-l');old.after(nb);fit(nb);
 let gone=false;const rm=()=>{if(!gone){gone=true;old.remove()}};old.addEventListener('animationend',rm);setTimeout(rm,450)}
function finish(){S.onboarded=true;hist=[];S.s='home';S.sheet=null;render('push');syncRail()}
let buildT;
function build(){S.ob=6;render('ob-fade');clearTimeout(buildT);buildT=setTimeout(()=>{if(S.s==='onboard'&&S.ob===6)finish()},2600)}
Object.assign(ACT,{
 obnext(){const n=S.ob||0;if(n===6)return;if(n===5)return build();step(nextOf(n),1)},
 obback(){const n=S.ob||0;if(n<=0||n===6)return;step(prevOf(n),-1)},
 obskip(){finish()},
 obnosay(){A().age=null;step(nextOf(1),1)},
 obpick(v){const[k,val]=v.split(':'),a=A();
  if(k==='top'){const i=a.top.indexOf(val);i<0?a.top.push(val):a.top.splice(i,1)}else{if(k==='who'&&val==='other'&&a.who!=='other')S.relAnim=true;a[k]=val}
  render()}
});

document.addEventListener('input',e=>{if(e.target.id==='ob-nm'&&S&&S.ans)S.ans.name=e.target.value});
/* keep the layout fitted after any render on these screens */
const _render=render;render=function(anim){if(S&&S.s==='onboard'&&(S.ob||0)===0)anim='';_render(anim);if(S&&S.s==='onboard')fit()};

/* ---------- review board + clickable entry ---------- */
const sel={who:'other',rel:'mom',age:'age2',fam:'fam0',last:'last0',pay:'pay1',top:['top0','top3','top5']};
Object.assign(PRESETS,{
 'ob-welcome':{s:'onboard',ob:0},
 'ob-who':{s:'onboard',ob:W,ans:{who:'other',rel:'mom',top:[]}},
 'ob-who-other':{s:'onboard',ob:W,ans:{who:'other',rel:'mom',top:[]}},
 'ob-age-mom':{s:'onboard',ob:1,ans:{who:'other',rel:'mom',age:'age3',top:[]}},
 'ob-age':{s:'onboard',ob:1,ans:{who:'other',rel:'mom',age:sel.age,top:[]}},
 'ob-family':{s:'onboard',ob:2,ans:{who:'other',rel:'mom',age:sel.age,fam:sel.fam,top:[]}},
 'ob-last':{s:'onboard',ob:3,ans:{who:'other',rel:'mom',age:sel.age,fam:sel.fam,last:sel.last,top:[]}},
 'ob-coverage':{s:'onboard',ob:4,ans:{who:'other',rel:'mom',age:sel.age,fam:sel.fam,last:sel.last,pay:sel.pay,top:[]}},
 'ob-topics':{s:'onboard',ob:5,ans:{...sel}},
 'ob-building':{s:'onboard',ob:6,ans:{...sel}}});
GROUPS.unshift(['Onboarding','first launch',[['ob-welcome','Welcome'],['ob-who','Who it’s for: Mom'],['ob-age','Age'],['ob-family','Family history'],['ob-last','Last mammogram'],['ob-coverage','Coverage'],['ob-topics','What to know first'],['ob-building','Building your playlist']]]);
// the clickable prototype starts at the welcome screen; history for the onboarding screens is linear
const _load=load;load=function(id){_load(id);if(S.s==='onboard'){hist=[];if(id==='ob-welcome')S.ans={top:[]};fit()}};
current='ob-welcome';

if(frameId&&PRESETS[frameId]&&frameId.startsWith('ob-')){document.body.classList.add('static','frame-only');document.body.style.background='transparent';mount(document.getElementById('root'));load(frameId)}
else if(frameId&&S)render();
else shell();
})();
