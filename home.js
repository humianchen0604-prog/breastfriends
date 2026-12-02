/* Breast Friends — Home driven by onboarding + "Find screening near me".
   Loads after onboarding.js. Replaces the five Home topics with the seven first-timer questions
   (pink → navy in hue order), filters them by what the person picked in onboarding, and adds a clinic finder. */
(function(){
/* ---------- copy ---------- */
Object.assign(STR.en,{
 youCan:'Ways to support',profiles:'Who you’re learning for',profilesSub:'Switch people to see stories and tips for each one.',me:'Me',addPerson:'Add someone',redo:'Edit answers',
 pickedFor:n=>`Picked for ${n}`,helpT:n=>`How to help ${n}`,help1:'Listen to a story together',help2:'Find a place and book a time',help3:'Go with her on the day',helpH:'You know her best. Each topic has a tip for you.',
 g0T_o:p=>`${cap(p)} doesn’t need routine mammograms yet.`,g0B_o:p=>`Encourage ${p} to notice how their breasts normally look and feel.`,g1T_o:p=>`For ${p}, mammograms usually start at 40.`,g1B_o:p=>`Ask what ${p} knows about their family’s health history.`,
 g2T_o:p=>`It’s time for ${p} to start: once every 2 years.`,g3T_o:p=>`${cap(p)} should keep going: once every 2 years until 74.`,g3B_o:p=>`Regular mammograms catch changes early. After 75, ${p} can decide with a doctor.`,
 gFam_o:p=>`With that family history, ${p} should ask a doctor about starting earlier or going more often.`,
 hpSub:'Pick a step to start.',hpN:'3 steps',later:'Maybe later',
 hs1T:'Listen to a story together',hs1B:'Play a short story when you’re together. It’s an easy way to start the talk.',hs1C:'Pick a story',
 hs2T:'Find a place and book a time',hs2B:'Search clinics near them and call together to book.',hs2C:'Find a place',
 hs3T:'Go with them on the day',hs3B:'Offer a ride and keep them company while they wait.',hs3C:'See events',
 insights:'Insights',srcL:'Source',forYouAge:a=>`For you · ${a}`,forAll:'For most women',src:'Source: U.S. Preventive Services Task Force, 2024',
 g0T:'You don’t need routine mammograms yet.',g0B:'Get to know how your breasts normally look and feel, and tell a doctor about any changes.',
 g1T:'Mammograms usually start at 40.',g1B:'Use these years to learn your family history. If your risk is high, your doctor may suggest starting sooner.',
 g2T:'It’s time to start: once every 2 years.',g2B:'Screening every 2 years from age 40 finds cancer early, when it’s easiest to treat.',
 g3T:'Keep going: once every 2 years until 74.',g3B:'Regular mammograms catch changes early. After 75, decide with your doctor.',
 gxT:'Most women should get a mammogram every 2 years from 40 to 74.',gxB:'It can find cancer early, often before you can feel a lump.',
 gFam:'With your family history, ask your doctor if you should start earlier or go more often.',
 what:'What is a mammogram?',why:'Why do I need one?',steps:'What happens, step by step',time:'How long does it take?',where:'Where can I get one?',cost:'How much does it cost?',costQ:'How much does it cost?',
 forYou:'Picked for you',allTopics:n=>`See all ${n} topics`,fewer:'Show my picks only',
 findT:'Find screening near me',findH:'Enter your ZIP code or address to see places in Kern County that offer mammograms.',findPh:'ZIP code or address',findGo:'Search',
 near:q=>`Near ${q}`,places:n=>`${n} places`,call:'Call',dir:'Directions',ewc:'You may qualify for a free mammogram through Every Woman Counts. Ask when you call.',
 tag3d:'3D mammogram',tagWomen:'Women’s center',tagEve:'Evening & weekend hours',tagScreen:'Screening mammogram',tagSlide:'Sliding-scale fees',tagUnins:'Uninsured welcome',tagRef:'Ask for a referral',tagAll:'Serves everyone',
 addr3:'3 locations in Bakersfield',findEmpty:'Type a ZIP code or address first'});
Object.assign(STR.es,{
 youCan:'Formas de apoyar',profiles:'Para quién aprendes',profilesSub:'Cambia de persona para ver historias y consejos para cada una.',me:'Yo',addPerson:'Agregar a alguien',redo:'Editar',
 pickedFor:n=>`Elegido para ${n}`,helpT:n=>`Cómo ayudar a ${n}`,help1:'Escuchen una historia juntas',help2:'Busca un lugar y agenda una cita',help3:'Acompáñala ese día',helpH:'Tú la conoces mejor. Cada tema tiene un consejo para ti.',
 g0T_o:p=>`${cap(p)} todavía no necesita mamografías de rutina.`,g0B_o:p=>`Anima a ${p} a conocer cómo se ven y se sienten sus senos.`,g1T_o:p=>`Para ${p}, las mamografías suelen empezar a los 40.`,g1B_o:p=>`Pregunta qué sabe ${p} del historial de salud de su familia.`,
 g2T_o:p=>`Es hora de que ${p} empiece: una vez cada 2 años.`,g3T_o:p=>`${cap(p)} debe seguir: una vez cada 2 años hasta los 74.`,g3B_o:p=>`Las mamografías regulares detectan cambios a tiempo. Después de los 75, ${p} puede decidir con su médico.`,
 gFam_o:p=>`Con ese historial familiar, ${p} debe preguntar al médico si empezar antes o ir más seguido.`,
 hpSub:'Elige un paso para empezar.',hpN:'3 pasos',later:'Quizás después',
 hs1T:'Escuchen una historia juntos',hs1B:'Pon una historia corta cuando estén juntos. Es una forma fácil de empezar a hablar.',hs1C:'Elegir historia',
 hs2T:'Busca un lugar y agenda una cita',hs2B:'Busca clínicas cerca y llamen juntos para agendar.',hs2C:'Buscar lugar',
 hs3T:'Acompáñale ese día',hs3B:'Ofrece llevarle y hacerle compañía mientras espera.',hs3C:'Ver eventos',
 insights:'Resumen',srcL:'Fuente',forYouAge:a=>`Para ti · ${a}`,forAll:'Para la mayoría',src:'Fuente: U.S. Preventive Services Task Force, 2024',
 g0T:'Todavía no necesitas mamografías de rutina.',g0B:'Conoce cómo se ven y se sienten tus senos normalmente y cuéntale a un médico cualquier cambio.',
 g1T:'Las mamografías suelen empezar a los 40.',g1B:'Aprovecha para conocer tu historial familiar. Si tu riesgo es alto, tu médico podría sugerir empezar antes.',
 g2T:'Es hora de empezar: una vez cada 2 años.',g2B:'Hacerla cada 2 años desde los 40 detecta el cáncer temprano, cuando es más fácil de tratar.',
 g3T:'Sigue: una vez cada 2 años hasta los 74.',g3B:'Las mamografías regulares detectan cambios a tiempo. Después de los 75, decide con tu médico.',
 gxT:'La mayoría de las mujeres debe hacerse una mamografía cada 2 años de los 40 a los 74.',gxB:'Puede detectar el cáncer temprano, a menudo antes de sentir un bulto.',
 gFam:'Por tu historial familiar, pregunta a tu médico si debes empezar antes o ir más seguido.',
 what:'¿Qué es una mamografía?',why:'¿Por qué la necesito?',steps:'Qué pasa, paso a paso',time:'¿Cuánto tarda?',where:'¿Dónde me la hago?',cost:'¿Cuánto cuesta?',costQ:'¿Cuánto cuesta?',
 forYou:'Elegido para ti',allTopics:n=>`Ver los ${n} temas`,fewer:'Solo mis temas',
 findT:'Encuentra dónde hacerte la mamografía',findH:'Escribe tu código postal o dirección para ver lugares en el condado de Kern.',findPh:'Código postal o dirección',findGo:'Buscar',
 near:q=>`Cerca de ${q}`,places:n=>`${n} lugares`,call:'Llamar',dir:'Cómo llegar',ewc:'Podrías calificar para una mamografía gratis con Every Woman Counts. Pregunta al llamar.',
 tag3d:'Mamografía 3D',tagWomen:'Centro para mujeres',tagEve:'Horario de tarde y fin de semana',tagScreen:'Mamografía de detección',tagSlide:'Tarifa según ingresos',tagUnins:'Sin seguro, bienvenida',tagRef:'Pide una referencia',tagAll:'Atiende a todas',
 addr3:'3 sedes en Bakersfield',findEmpty:'Escribe primero un código postal o dirección'});
if(STR.pa)Object.assign(STR.pa,{what:'ਮੈਮੋਗ੍ਰਾਮ ਕੀ ਹੈ?',why:'ਮੈਨੂੰ ਇਸਦੀ ਲੋੜ ਕਿਉਂ ਹੈ?',steps:'ਕੀ ਹੁੰਦਾ ਹੈ, ਕਦਮ-ਦਰ-ਕਦਮ',time:'ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?',where:'ਮੈਂ ਕਿੱਥੇ ਕਰਵਾ ਸਕਦੀ ਹਾਂ?',cost:'ਕਿੰਨਾ ਖਰਚਾ ਆਉਂਦਾ ਹੈ?',costQ:'ਕਿੰਨਾ ਖਰਚਾ ਆਉਂਦਾ ਹੈ?'});

/* ---------- shapes (Figma vocabulary: quads, pills, waves, stacks) ---------- */
const SHP={
 quad:c=>`<svg viewBox="0 0 75 75" width="100%" height="100%"><g fill="${c}"><circle cx="20" cy="20" r="20"/><circle cx="55" cy="20" r="20"/><circle cx="20" cy="55" r="20"/><circle cx="55" cy="55" r="20"/></g></svg>`,
 pills:c=>`<svg viewBox="0 0 76 90" width="100%" height="100%"><g fill="${c}"><rect x="0" y="0" width="39" height="90" rx="19.5"/><rect x="37" y="0" width="39" height="90" rx="19.5"/></g></svg>`,
 waves:c=>`<svg viewBox="0 0 86 90" width="100%" height="100%"><g fill="${c}"><ellipse cx="43" cy="17.5" rx="43" ry="17.5"/><ellipse cx="43" cy="45" rx="43" ry="17.5"/><ellipse cx="43" cy="72.5" rx="43" ry="17.5"/></g></svg>`,
 stack:c=>`<svg viewBox="0 0 104 90" width="100%" height="100%"><g fill="${c}"><rect x="0" y="0" width="104" height="46" rx="23"/><rect x="0" y="43" width="104" height="47" rx="23"/></g></svg>`,
 combs:c=>`<svg viewBox="0 0 76 90" width="100%" height="100%"><g fill="${c}"><rect x="0" y="0" width="30" height="110" rx="15"/><rect x="23" y="0" width="30" height="110" rx="15"/><rect x="46" y="0" width="30" height="110" rx="15"/></g></svg>`};
/* order = onboarding order = hue order (pink → navy) */
const Q=[
 {id:'what',k:'top0',bg:'#e56296',ink:'#f4f1ec',sc:'#f0a3c3',sh:'quad',kw:'what mammogram x-ray qué es radiografía'},
 {id:'why',k:'top1',bg:'#fb4238',ink:'#f4f1ec',sc:'#fd9a74',sh:'pills',kw:'why need early porque necesito'},
 {id:'steps',k:'top2',bg:'#f0fdb5',ink:'#1d2567',sc:'#b9c6e4',sh:'waves',kw:'steps process happens proceso pasos'},
 {id:'hurt',k:'top3',bg:'#dceff8',ink:'#1d2567',sc:'#b5c6f8',sh:'stack',kw:'pain hurt squeeze dolor duele ਦਰਦ'},
 {id:'time',k:'top4',bg:'#c4d5f8',ink:'#1d2567',sc:'#9faff8',sh:'combs',kw:'time long minutes tiempo tarda'},
 {id:'cost',k:'top5',bg:'#9faff8',ink:'#1d2567',sc:'#e56296',sh:'quad',kw:'cost price free insurance costo cuesta gratis seguro ਖਰਚਾ ਮੁਫ਼ਤ'},
 {id:'where',k:'top6',bg:'#1d2567',ink:'#f4f1ec',sc:'#5f6ab8',sh:'pills',kw:'where clinic near van dónde clínica cerca'}];

/* stories per question, re-using the real survivor and clinician videos already in the prototype */
const VIDEOS=window.VIDEOS,V0=VIDEOS,H0=V0.hurt.slice(),C0=V0.cost.slice(),F0=V0.family,A0=V0.after,G0=V0.getting;
Object.assign(VIDEOS,{
 what:[H0[1],H0[2],H0[3]],
 why:[F0[0],H0[5],A0[3],C0[2]],
 steps:[H0[2],H0[0],H0[1]],
 hurt:H0,
 time:[H0[2],H0[0],H0[3]],
 cost:C0,
 where:[G0[0],C0[0],G0[2],G0[1]]});
const old=TOPICS.filter(x=>!Q.some(q=>q.id===x.id));
TOPICS.splice(0,TOPICS.length,...Q.map(q=>({id:q.id,bg:q.bg,ink:q.ink,n:VIDEOS[q.id].length,kw:q.kw,icon:'',tile:''})),...old);
for(const q of Q){
 SHAPES[q.id]=`<span class="abs" aria-hidden="true" style="left:292px;top:36px;width:80px;height:80px">${SHP[q.sh](q.sc)}</span>`;
 TILE[q.id]=`<span class="abs" aria-hidden="true" style="right:-12px;bottom:-16px;width:72px;height:72px">${SHP[q.sh](q.sc)}</span>`;
 HERO[q.id]=`<span class="abs" aria-hidden="true" style="left:250px;top:-16px;width:140px;height:140px">${SHP[q.sh](q.sc)}</span>`}

/* ---------- clinics (public listings, Kern County) ---------- */
const CLINICS=[
 {n:'Kern Radiology – Women’s Center',a:'9920 Brimhall Rd, Bakersfield, CA 93312',tel:'6615017180',zip:'93312',tags:['tag3d','tagWomen'],free:false},
 {n:'Quest Imaging · Adventist Health',a:null,q:'Quest Imaging Adventist Health Bakersfield',tel:'6616335000',zip:'',tags:['tag3d','tagEve'],free:false},
 {n:'Kern Radiology Old River',a:'9900 Stockdale Hwy, Ste 100, Bakersfield, CA 93311',tel:'6613620126',zip:'93311',tags:['tagScreen','tag3d'],free:false},
 {n:'Clinica Sierra Vista · 34th Street',a:'2000 Physicians Blvd, Bakersfield, CA 93301',tel:'6616353050',zip:'93301',tags:['tagSlide','tagUnins'],free:true},
 {n:'Omni Family Health · White Lane',a:'4151 Mexicali Dr, Bakersfield, CA 93313',tel:'8667076664',zip:'93313',tags:['tagSlide','tagAll','tagRef'],free:true}];
const fmtTel=d=>d.length===10?`(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`:d;

/* ---------- styles ---------- */
const css=`
.bf-hfold{background:var(--pearl);border-radius:20px;margin:4px 0 8px;overflow:hidden}
.bf-fold-h{display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;text-align:left;color:var(--nightfall)}
.bf-fold-h .t{flex:1;min-width:0}.bf-fold-h b{display:block;font-size:17px;font-weight:700}.bf-fold-h small{display:block;font-size:13px;font-weight:500;color:var(--ink-slate);margin-top:2px}
.bf-fold-h>svg{transition:transform .24s cubic-bezier(.23,1,.32,1)}
.bf-hico{width:40px;height:40px;border-radius:50%;background:#f8d3e2;display:flex;align-items:center;justify-content:center;flex:none}
.bf-fold-b{padding:6px 14px 0;display:flex;flex-direction:column;gap:0;animation:obrel .3s cubic-bezier(.23,1,.32,1) both}
.bf-hstep{position:relative;display:flex;align-items:flex-start;gap:14px;width:100%;padding:0 4px 22px;text-align:left;color:var(--nightfall);background:none}
.bf-hstep:not(:last-child)::before{content:"";position:absolute;left:18px;top:34px;bottom:4px;border-left:2px dashed #f2b8cf}
.bf-hnum{position:relative;z-index:1;flex:none;width:30px;height:30px;border-radius:50%;background:#f8d3e2;color:#c2386f;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700}
.bf-hstep .t{padding-top:4px;flex:1;min-width:0}.bf-hstep b{display:block;font-size:16px;font-weight:700;line-height:1.25}
.bf-hstep small{display:block;margin-top:4px;font-size:14px;font-weight:500;line-height:1.35;color:var(--ink-slate)}
.bf-cta{display:inline-flex;align-items:center;gap:4px;margin-top:10px;height:32px;padding:0 12px;border-radius:999px;background:var(--nightfall);color:var(--sand);font-style:normal;font-size:13px;font-weight:600}
.bf-x{position:absolute;right:20px;top:34px;width:40px;height:40px;border-radius:50%;background:var(--pearl);display:flex;align-items:center;justify-content:center;z-index:2}
.bf-hp{padding-bottom:8px}
.bf-later{display:block;width:100%;height:48px;font-size:15px;font-weight:600;color:var(--nightfall)}
.bf-hp{padding:0 16px}
.bf-pfbtn{width:36px;height:36px;display:flex;align-items:center;justify-content:center}
.bf-pav{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font-weight:700;letter-spacing:-.2px;line-height:1}
.bf-pav.add{width:44px;height:44px;background:transparent;border:2px dashed rgba(29,37,103,.3);color:var(--nightfall);font-size:22px;font-weight:600}
.bf-prow{position:relative}
.bf-prow .row{padding-right:92px;box-shadow:inset 0 0 0 0 transparent;transition:box-shadow .2s ease}
.bf-prow.on .row{box-shadow:inset 0 0 0 2px var(--nightfall)}
.bf-prow .t small{display:block;margin-top:2px;font-size:13px;font-weight:500;color:var(--ink-slate);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}
.bf-prow .tick{position:absolute;right:16px}
.bf-redo{position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:13px;font-weight:600;color:var(--ink-slate);text-decoration:underline;text-underline-offset:2px}
.bf-help{background:#f8d3e2;border-radius:24px;padding:18px 18px 14px;margin-bottom:20px;color:var(--nightfall)}
.bf-help>b{display:block;font-size:20px;font-weight:700;letter-spacing:-.2px}
.bf-help p{margin-top:4px;font-size:14px;font-weight:500;line-height:1.35;color:var(--ink-slate)}
.bf-help ol{list-style:none;margin-top:12px;display:flex;flex-direction:column;gap:6px}
.bf-help li,.bf-help li button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;font-size:15px;font-weight:600;text-align:left;color:var(--nightfall)}
.bf-help li button svg{margin-left:auto}
.bf-help li span{flex:none;width:26px;height:26px;border-radius:50%;background:#e56296;color:var(--sand);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700}
.bf-tip{display:block;font-size:14px;font-weight:700;margin-bottom:2px}
.bf-age .fam{flex-direction:column;gap:0}
.bf-age{background:var(--pearl);border-radius:20px;padding:16px 18px 14px;margin-bottom:14px}
.bf-age .chip{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;font-size:12px;font-weight:600;letter-spacing:.3px}
.bf-age h3{margin-top:10px;font-size:18px;font-weight:700;line-height:1.25;color:var(--nightfall)}
.bf-age p{margin-top:6px;font-size:14px;font-weight:500;line-height:1.4;color:var(--ink-slate)}
.bf-age .fam{display:flex;gap:8px;align-items:flex-start;margin-top:10px;padding:10px 12px;border-radius:14px;background:#f0fdb5;color:var(--nightfall);font-size:13px;font-weight:600;line-height:1.35}
.bf-age small{display:block;margin-top:10px;font-size:11px;font-weight:500;color:rgba(107,111,146,.8)}
.bf-fold{display:flex;align-items:center;justify-content:space-between;width:100%;font:inherit;text-transform:inherit;color:inherit}
.bf-fchev{width:32px;height:32px;border-radius:50%;background:var(--pearl);display:flex;align-items:center;justify-content:center;transition:transform .24s cubic-bezier(.23,1,.32,1)}
.bf-fchev.up{transform:rotate(180deg)}
.bf-pl section{border-radius:20px;padding:20px;margin-bottom:12px}
.bf-pl .hd{display:flex;width:100%;min-height:52px;align-items:center;justify-content:space-between;gap:12px;text-align:left}
.bf-pl .hd .l{display:flex;gap:12px;align-items:center;min-width:0}
.bf-pl .hd b{display:block;font-size:20px;font-weight:700;line-height:1.15}
.bf-pl .hd small{display:block;font-size:16px;opacity:.85;margin-top:2px}
.bf-pl .cv{flex:none;transition:transform .24s cubic-bezier(.23,1,.32,1)}
.bf-pl .it{display:flex;align-items:center;justify-content:space-between;margin-top:20px}
.bf-pl .it .who{display:flex;gap:10px;align-items:center;min-width:0;text-align:left}
.bf-pl .it b{display:block;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bf-pl .it small{display:block;font-size:14px;opacity:.8;white-space:nowrap}
.hero-topic b{white-space:normal!important;max-width:262px;line-height:1.15}
#scr:has(.tabbar) .scroll{-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 104px),transparent 100%);mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 104px),transparent 100%)}
#scr:has(.tabbar) .scroll.bf-up{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 28px,#000 calc(100% - 104px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 28px,#000 calc(100% - 104px),transparent 100%)}
.stack .bf-more{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:44px;margin:2px 0 8px;border-radius:999px;font-size:15px;font-weight:600;color:var(--nightfall)}
.stack .bf-sec{margin-top:28px}
.bf-find{background:var(--pearl);border-radius:24px;padding:20px 16px 16px}
.bf-find p{font-size:15px;font-weight:500;line-height:1.4;color:var(--ink-slate)}
.bf-form{display:flex;gap:8px;margin-top:16px}
.bf-in{flex:1;min-width:0;height:52px;display:flex;align-items:center;gap:8px;padding:0 14px;border-radius:999px;background:var(--sand)}
.bf-in input{flex:1;min-width:0;border:0;background:none;font:500 16px var(--pg);color:var(--nightfall);outline:none}
.bf-in input::placeholder{color:rgba(107,111,146,.8)}
.bf-go{height:52px;padding:0 18px;border-radius:999px;background:var(--nightfall);color:var(--sand);font-size:16px;font-weight:600;flex:none}
.bf-chips{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.bf-chips button{height:32px;padding:0 12px;border-radius:999px;background:var(--sand);font-size:14px;font-weight:600}
.bf-res{margin-top:12px}
.bf-res-h{display:flex;justify-content:space-between;align-items:baseline;margin:6px 4px 10px;font-size:15px;font-weight:600}
.bf-res-h span{color:var(--ink-slate);font-weight:500}
.bf-ewc{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;border-radius:20px;background:#f8d3e2;color:var(--nightfall);font-size:14px;font-weight:500;line-height:1.35;margin-bottom:10px}
.bf-cl{background:var(--pearl);border-radius:20px;padding:16px;margin-bottom:10px}
.bf-cl b{display:block;font-size:17px;font-weight:700;line-height:1.25}
.bf-cl .ad{display:block;margin-top:4px;font-size:14px;font-weight:500;line-height:1.3;color:var(--ink-slate)}
.bf-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.bf-tags i{font-style:normal;height:26px;padding:0 10px;display:inline-flex;align-items:center;border-radius:999px;background:var(--sand);font-size:12px;font-weight:600}
.bf-tags i.free{background:#f0fdb5}
.bf-acts{display:flex;gap:8px;margin-top:14px}
.bf-acts a{flex:1;white-space:nowrap;height:44px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:999px;font-size:15px;font-weight:600;text-decoration:none}
.bf-acts .c{flex:1.35;background:var(--nightfall);color:var(--sand)}
.bf-acts .d{background:var(--sand);color:var(--nightfall)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const PIN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b6f92" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const PHONE=c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>`;
const ARROW='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>';
const CHEV=up=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:rotate(${up?180:0}deg)"><path d="M6 9l6 6 6-6"/></svg>`;

/* answers survive moving around the review rail */
/* ---------- profiles: learn for yourself and for the people you care about ---------- */
const PROFILES=[];let ACTIVE=0;
/* review board default: someone learning for their mom */
const DEF={who:'other',rel:'mom',age:'age2',fam:'fam0',last:'last0',pay:'pay1',top:['top0','top3','top5']};
const ans=()=>S.ans||(PROFILES[ACTIVE]&&PROFILES[ACTIVE].ans)||DEF;
const isOther=a=>(a||ans()).who==='other';
const rel=a=>window.BFrel?BFrel(a||ans()):null;
const nameOf=a=>{const r=rel(a);return r?r.label:t('me')};
const cap=x=>x.charAt(0).toUpperCase()+x.slice(1);
const phr=a=>{const r=rel(a);return r?r.phrase:''};
const O=(k,...x)=>isOther()&&STR.en[k+'_o']!==undefined?t(k+'_o',phr()):t(k,...x);
const PERSON='<svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#1d2567" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="14" cy="9.5" r="4.75"/><path d="M5.5 24c.8-4.6 4.2-7.5 8.5-7.5s7.7 2.9 8.5 7.5"/></svg>';
const PCOL=[['#1d2567','#f4f1ec'],['#e56296','#f4f1ec'],['#fb4238','#f4f1ec'],['#9faff8','#1d2567'],['#f0fdb5','#1d2567']];
function avatar(i,a,size){const [bg,ink]=PCOL[i%PCOL.length],n=nameOf(a);return `<span class="bf-pav" style="width:${size}px;height:${size}px;background:${bg};color:${ink};font-size:${Math.round(size*.4)}px" aria-hidden="true">${isOther(a)?esc(n.charAt(0).toUpperCase()):t('me')}</span>`}
function ensureMe(){if(!PROFILES.length){PROFILES.push({ans:S.ans||JSON.parse(JSON.stringify(DEF))});ACTIVE=0}}
function saveProfile(){const a=JSON.parse(JSON.stringify(S.ans||{top:[]}));if(!a.who)a.who='me';
 if(S.editing!=null&&PROFILES[S.editing]){PROFILES[S.editing].ans=a;ACTIVE=S.editing}else{PROFILES.push({ans:a});ACTIVE=PROFILES.length-1}
 S.editing=null;S.ans=PROFILES[ACTIVE].ans;if(a.who==='other')S.pendingHelp=true}
function summary(a){const bits=[];if(a.age)bits.push(t(a.age));if(a.fam==='fam0'||a.fam==='fam1')bits.push(t('famShort'));if(a.pay)bits.push(t(a.pay+'_s'));return bits.join(' · ')||'—'}
Object.assign(STR.en,{famShort:'Family history',pay0_s:'Own insurance',pay1_s:'Medi-Cal or Medicare',pay2_s:'No insurance',pay3_s:'Insurance unsure'});
Object.assign(STR.es,{famShort:'Historial familiar',pay0_s:'Seguro propio',pay1_s:'Medi-Cal o Medicare',pay2_s:'Sin seguro',pay3_s:'Seguro sin confirmar'});
SH.profiles=function(){ensureMe();
 return `<h2>${t('profiles')}</h2><p class="sub">${t('profilesSub')}</p><div class="body">
 ${PROFILES.map((pf,i)=>{const on=i===ACTIVE;return `<div class="bf-prow${on?' on':''}"><button class="row press" data-a="pfswitch:${i}" role="radio" aria-checked="${on}">${avatar(i,pf.ans,44)}<span class="t"><b>${esc(nameOf(pf.ans))}</b><small>${summary(pf.ans)}</small></span></button>
  <button class="bf-redo" data-a="pfredo:${i}">${t('redo')}</button></div>`}).join('')}
 <button class="row press bf-add" data-a="pfadd"><span class="bf-pav add" aria-hidden="true">+</span><span class="t"><b>${t('addPerson')}</b></span></button></div>`};
function startOb(a,editing){closeSheet();S.editing=editing;S.ans=a;hist=[];S.s='onboard';S.ob=7;S.allTopics=false;render('push');syncRail()}
const picked=()=>{const top=(ans().top)||[];return Q.filter(q=>top.includes(q.k))};

function finder(){const q=S.near,a=ans(),low=a.pay==='pay2'||a.pay==='pay3';
 let list=CLINICS.slice();
 if(q){const z=(q.match(/\b9\d{4}\b/)||[])[0];list.sort((x,y)=>((y.zip&&y.zip===z)-(x.zip&&x.zip===z))||(low?(y.free-x.free):0))}
 else if(low)list.sort((x,y)=>y.free-x.free);
 const card=c=>{const where=c.a||t('addr3'),mq=encodeURIComponent(c.a||c.q);
  return `<div class="bf-cl"><b>${c.n}</b><span class="ad">${where}</span>
  <div class="bf-tags">${c.tags.map(k=>`<i class="${(k==='tagSlide'||k==='tagUnins')?'free':''}">${t(k)}</i>`).join('')}</div>
  <div class="bf-acts"><a class="c press" href="tel:+1${c.tel}" data-call="${fmtTel(c.tel)}">${PHONE('#f4f1ec')}${fmtTel(c.tel)}</a><a class="d press" href="https://www.google.com/maps/search/?api=1&query=${mq}" target="_blank" rel="noopener">${ARROW}${t('dir')}</a></div></div>`};
 return `<div class="bf-find"><p>${t('findH')}</p>
  <form class="bf-form" id="bf-near" role="search"><label class="bf-in">${PIN}<input id="bf-zip" name="zip" inputmode="text" autocomplete="postal-code" placeholder="${t('findPh')}" value="${q?esc(q):''}" aria-label="${t('findPh')}"></label><button class="bf-go press" type="submit">${t('findGo')}</button></form>
  <div class="bf-chips">${['93301','93312','Arvin','Delano'].map(c=>`<button type="button" data-a="near:${c}">${c}</button>`).join('')}</div></div>
  ${q?`<div class="bf-res" id="bf-res"><div class="bf-res-h">${t('near',esc(q))}<span>${t('places',list.length)}</span></div>
   ${low?`<div class="bf-ewc">${check('#1d2567',16)}<span>${t('ewc')}</span></div>`:''}${list.map(card).join('')}</div>`:''}`}

/* helping someone else: three steps, shown once as a sheet after onboarding, then folded on Home */
const NUM=n=>`<span class="bf-hnum" aria-hidden="true">${n}</span>`;
function helpSteps(){return [1,2,3].map(i=>{const inner=`<span class="bf-hnum">${i}</span><span class="t"><b>${t('hs'+i+'T')}</b><small>${t('hs'+i+'B')}</small>${i<3?`<i class="bf-cta">${t('hs'+i+'C')}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></i>`:''}</span>`;
 return i<3?`<button class="bf-hstep press" data-a="hp:${i}">${inner}</button>`:`<div class="bf-hstep">${inner}</div>`}).join('')}
function helpFold(){const op=!!S.helpOpen;return `<section class="bf-hfold${op?' open':''}"><button class="bf-fold-h" data-a="helpfold" aria-expanded="${op}"><span class="bf-hico" aria-hidden="true">${PERSON.replace('#1d2567','#e56296')}</span><span class="t"><b>${t('helpT',esc(phr()))}</b><small>${t('hpN')}</small></span>${CHEV(op)}</button>${op?`<div class="bf-fold-b">${helpSteps()}</div>`:''}</section>`}
SH.helpplan=function(){return `<button class="bf-x press" data-a="close" aria-label="${t('close')}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 style="white-space:normal;padding-right:72px;margin-bottom:16px">${t('helpT',esc(phr()))}</h2><div class="body bf-hp">${helpSteps()}</div>`};
V.home=function(){if(S.pendingHelp){S.pendingHelp=false;setTimeout(()=>{if(S.s==='home'){S.sheet='helpplan';render()}},420)}const p=picked(),all=!p.length||S.allTopics,show=all?Q:p,oth=isOther(),nm=nameOf();ensureMe();
 const head=apphead(t('hello'),true).replace('<div class="acts">',`<div class="acts"><button class="iconbtn" data-a="sheet:profiles" aria-label="${t('profiles')}: ${esc(nm)}">${PERSON}</button>`);
 const help=oth?helpFold():'';
 return `${head}
 <div class="scroll" style="top:123px"><div class="stack"><h2>${p.length&&!S.allTopics?(oth?t('pickedFor',esc(nm)):t('forYou')):t('mam')}</h2>
 ${show.map(q=>{const x=TOPICS.find(o=>o.id===q.id);return `<button class="tcard press" data-a="topic:${x.id}" style="background:${x.bg};color:${x.ink}"><b>${t(x.id)}</b><span class="n">${t('stories',x.n)}</span>${SHAPES[x.id]}</button>`}).join('')}
 ${p.length&&p.length<Q.length?`<button class="bf-more press" data-a="alltopics">${S.allTopics?t('fewer'):t('allTopics',Q.length)}${CHEV(S.allTopics)}</button>`:''}
 ${help}<h2 class="bf-sec">${t('findT')}</h2>${finder()}
 </div></div>${playbar()}${tabbar('home')}`};

Object.assign(ACT,{
 alltopics(){S.allTopics=!S.allTopics;render()},
 helpfold(){S.helpOpen=!S.helpOpen;render()},
 hp(v){const i=+v;closeSheet();if(i===1){const p=picked()[0]||Q[0];ACT.topic(p.id)}else if(i===2)ACT.gofind();else ACT.nav('events')},
 pfswitch(v){const i=+v;if(!PROFILES[i])return;ACTIVE=i;S.ans=PROFILES[i].ans;S.allTopics=false;closeSheet();render('ob-fade')},
 pfadd(){ensureMe();startOb({who:'other',top:[]},null)},
 pfredo(v){const i=+v;startOb(JSON.parse(JSON.stringify(PROFILES[i].ans)),i)},
 gofind(){hist=[];S.s='home';S.sheet=null;render('push');syncRail();setTimeout(()=>{const h=[...app.querySelectorAll('.bf-sec')].pop(),sc=app.querySelector('.scroll');if(h&&sc)sc.scrollTo({top:h.offsetTop-8,behavior:'smooth'})},60)},
 findfold(){S.findOpen=S.findOpen===false;render()},
 pl(v){const[id,i]=v.split(':');S.open=id;closeSheet();window.bfStart(id,+i);render()},
 near(v){S.near=v;render();reveal()}});
function reveal(){setTimeout(()=>{const r=app.querySelector('#bf-res'),sc=app.querySelector('.scroll');if(r&&sc)sc.scrollTo({top:r.offsetTop-12,behavior:'smooth'})},30)}
document.addEventListener('submit',e=>{if(e.target.id!=='bf-near')return;e.preventDefault();const v=e.target.querySelector('input').value.trim();if(!v){toast(t('findEmpty'));return}S.near=v;render();reveal()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-call]');if(a&&window.top!==window)toast(t('calling')?t('calling',a.dataset.call):a.dataset.call)});

/* age-based guidance on "Why do I need one?" (USPSTF 2024: every 2 years, ages 40–74) */
function ageCard(tp){const a=ans(),i={age0:0,age1:1,age2:2,age3:3}[a.age],fam=a.fam==='fam0'||a.fam==='fam1',g=i==null?'gx':'g'+i,who=isOther()?esc(nameOf())+' · ':'';
 return `<div class="bf-age"><span class="chip" style="background:${tp.bg};color:${tp.ink}">${t('insights')} · ${who}${i==null?t('forAll'):t(a.age)}</span>
 <h3>${O(g+'T')}</h3><p>${O(g+'B')}</p>${fam?`<div class="fam" style="background:color-mix(in srgb,${tp.bg} 20%,#fff)"><span>${O('gFam')}</span></div>`:''}</div>`}
/* "Insights" on every topic page, tailored to onboarding answers */
const X=(en,es)=>({en,es});
const SRC={usp:X('U.S. Preventive Services Task Force, 2024','U.S. Preventive Services Task Force, 2024'),
 cost:X('Medicare.gov · CA Dept. of Health Care Services (Every Woman Counts) · GoodRx','Medicare.gov · CA Dept. of Health Care Services (Every Woman Counts) · GoodRx'),
 ewc:X('CA Dept. of Health Care Services','CA Dept. of Health Care Services')};
const INS={
 what:a=>({T:X('A quick, low-dose X-ray of your breasts.','Una radiografía rápida y de dosis baja de los senos.'),
   B:X('A tech takes pictures of each breast to look for changes too small to feel.','Una técnica toma imágenes de cada seno para buscar cambios demasiado pequeños para sentirlos.')}),
 why:null,
 steps:a=>({T:X('Check in, change, a few quick pictures, done.','Te registras, te cambias, unas fotos rápidas y listo.'),
   B:X('You undress from the waist up. The tech presses each breast between two plates for a few seconds per picture.','Te quitas la ropa de la cintura para arriba. La técnica presiona cada seno unos segundos por imagen.')}),
 hurt:a=>({T:X('Most women feel pressure, not pain.','La mayoría siente presión, no dolor.'),
   B:X('Each squeeze lasts only a few seconds and stops as soon as the plate lifts.','Cada presión dura solo unos segundos y termina al levantar la placa.')}),
 time:a=>({T:X('Usually under an hour, start to finish.','Normalmente menos de una hora en total.'),
   B:X('Most of it is check-in and changing. The pictures take just a few minutes.','Casi todo es registro y cambiarte. Las imágenes toman solo unos minutos.'),
   N:a.last==='last0'?X('Bring your ID and insurance card, and arrive a little early for paperwork.','Lleva tu identificación y tarjeta de seguro, y llega un poco antes para los papeles.'):null}),
 cost:a=>{const p=a.pay;
   if(p==='pay0')return{chipX:X('Your own insurance','Seguro propio'),T:X('Likely $0 for a screening mammogram.','Probablemente $0 por una mamografía de detección.'),
     B:X('Private plans must cover screening every 1 to 2 years from age 40.','Los planes privados deben cubrir la detección cada 1 o 2 años desde los 40.'),
     N:X('A follow-up (diagnostic) mammogram can cost more. Ask your plan before you go.','Una mamografía de seguimiento (diagnóstica) puede costar más. Pregunta a tu plan.'),S:SRC.cost};
   if(p==='pay1')return{chipX:X('Medi-Cal or Medicare','Medi-Cal o Medicare'),T:X('Likely $0 for your screening.','Probablemente $0 por tu mamografía.'),
     B:X('Medicare covers a screening mammogram every 12 months from 40, with no cost when the provider accepts Medicare. Medi-Cal covers screening too.','Medicare cubre una mamografía cada 12 meses desde los 40, sin costo si el proveedor acepta Medicare. Medi-Cal también la cubre.'),
     N:X('A follow-up (diagnostic) mammogram may have a cost.','Una mamografía de seguimiento (diagnóstica) puede tener costo.'),S:SRC.cost};
   if(p==='pay2')return{chipX:X('No insurance','Sin seguro'),T:X('It can be free through Every Woman Counts.','Puede ser gratis con Every Woman Counts.'),
     B:X('California’s program covers mammograms for women 40 and older with low income and no or limited insurance. Paying yourself is often $100–$300.','El programa de California cubre mamografías para mujeres de 40 o más con bajos ingresos y sin seguro o con seguro limitado. Pagarla tú suele costar $100–$300.'),
     N:X('Call Every Woman Counts at (800) 511-2300, any time.','Llama a Every Woman Counts al (800) 511-2300, a cualquier hora.'),S:SRC.cost};
   return{T:X('With insurance, a screening mammogram is usually $0.','Con seguro, la mamografía de detección suele costar $0.'),
     B:X('Without insurance it’s often $100–$300, and Every Woman Counts may cover it for free.','Sin seguro suele costar $100–$300, y Every Woman Counts podría cubrirla gratis.'),S:SRC.cost}},
 where:a=>{const low=a.pay==='pay2'||a.pay==='pay3';
   return low?{T:X('Start with a community clinic.','Empieza con una clínica comunitaria.'),B:X('Clinica Sierra Vista and Omni Family Health in Bakersfield charge based on income and welcome people without insurance.','Clinica Sierra Vista y Omni Family Health en Bakersfield cobran según tus ingresos y atienden a personas sin seguro.'),go:1}
     :{T:X('5 places in Kern County take mammogram appointments.','5 lugares en el condado de Kern hacen mamografías.'),B:X('Several offer 3D mammograms, and Quest Imaging has evening and weekend hours.','Varios ofrecen mamografía 3D, y Quest Imaging abre tardes y fines de semana.'),go:1}}};
/* caregiver mode: facts about her, plus one thing you can do */
const HELP={what:X('Explain it simply: a quick X-ray that takes a few minutes.','Explícalo fácil: una radiografía rápida de unos minutos.'),
 steps:X('Offer to drive them and wait with them.','Ofrece llevarla y esperarla.'),
 hurt:X('Tell them it’s pressure for a few seconds. Many women say it was easier than they expected.','Dile que es presión por unos segundos. Muchas dicen que fue más fácil de lo que esperaban.'),
 time:X('Pick a time that works for you both, so you can go along.','Elijan una hora que les sirva a las dos para que puedas acompañarla.'),
 where:X('Call the clinic together and book a time.','Llamen juntas a la clínica y agenden una cita.')};
const HELPCOST={pay0:X('Help them check their plan before booking.','Ayúdala a revisar su plan antes de agendar.'),pay1:X('Remind them to bring their Medi-Cal or Medicare card.','Recuérdale llevar su tarjeta de Medi-Cal o Medicare.'),
 pay2:X('Call Every Woman Counts together: (800) 511-2300.','Llama con ella a Every Woman Counts: (800) 511-2300.'),pay3:X('Help them find out if they have coverage.','Ayúdala a averiguar si tiene cobertura.')};
const SHE={what:{T:X('A quick, low-dose X-ray of the breasts.','Una radiografía rápida y de dosis baja de los senos.')},
 steps:{B:X('They undress from the waist up. The tech presses each breast between two plates for a few seconds per picture.','Se quita la ropa de la cintura para arriba. La técnica presiona cada seno unos segundos por imagen.')},
 cost:{pay0:X('Likely $0 for their screening.','Probablemente $0 por su mamografía.'),pay1:X('Likely $0 for their screening.','Probablemente $0 por su mamografía.')}}
function insightCard(tp){if(tp.id==='why')return ageCard(tp);const f=INS[tp.id];if(!f)return '';const a=ans(),c={...f(a)};
 if(isOther(a)){const sh=SHE[tp.id]||{};if(sh.T)c.T=sh.T;if(sh.B)c.B=sh.B;if(tp.id==='cost'&&sh[a.pay])c.T=sh[a.pay];c.N=tp.id==='cost'?(HELPCOST[a.pay]||HELPCOST.pay3):HELP[tp.id];c.help=1}
 const ctx=[isOther(a)?esc(nameOf(a)):'',c.chipX?L(c.chipX):''].filter(Boolean).join(' · ');
 return `<div class="bf-age"><span class="chip" style="background:${tp.bg};color:${tp.ink}">${t('insights')}${ctx?` · ${ctx}`:''}</span>
 <h3>${L(c.T)}</h3><p>${L(c.B)}</p>${c.N?`<div class="fam" style="background:color-mix(in srgb,${tp.bg} 20%,#fff)">${c.help?`<b class="bf-tip">${t('youCan')}</b>`:''}<span>${L(c.N)}</span></div>`:''}
 ${c.go?`<button class="bf-go press" style="height:40px;margin-top:12px;font-size:14px" data-a="gofind">${t('findT')}</button>`:''}</div>`}
/* profile photos sit on pink everywhere */
PEOPLE.forEach(p=>{p.bg='#f0a3c3'});
/* topic page: no title text next to the back button */
const _vt=V.topic;V.topic=function(){const tp=TOPICS.find(o=>o.id===S.topic)||TOPICS[0],keep=PEOPLE.map(p=>p.bg);PEOPLE.forEach(p=>{p.bg=tp.bg});let html=_vt();PEOPLE.forEach((p,i)=>{p.bg=keep[i]});html=html.replace('<div class="scroll" style="top:247px;padding:0 16px 170px">',m=>m+insightCard(tp));return html.replace(/(<div class="bar-head">[\s\S]*?)<b>[\s\S]*?<\/b>/,'$1<b aria-hidden="true"></b>')};
/* playlist sheet mirrors the topics on Home, in the same colors and shapes */
window.SH_PL=1;SH.playlist=function(){const p=picked(),show=(!p.length||S.allTopics)?Q:p,clk=window.bfClk?bfClk():{};
 if(!show.some(q=>q.id===S.open))S.open=show[0].id;
 const chev=(c,op)=>`<svg class="cv" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(${op?180:0}deg)"><path d="M6 9l6 6 6-6"/></svg>`;
 const keb=c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="${c}"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`;
 const btn=(q,on)=>`<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="${q.ink==='#1d2567'?'#1d2567':'#ffffff'}"/>${on?`<rect x="9.5" y="8.5" width="3.2" height="11" rx="1.2" fill="${q.bg}"/><rect x="15.3" y="8.5" width="3.2" height="11" rx="1.2" fill="${q.bg}"/>`:`<path d="M11.4 8.6c-1-.6-2.2.1-2.2 1.3v8.2c0 1.2 1.2 1.9 2.2 1.3l6.6-4.1c1-.6 1-2 0-2.6z" fill="${q.bg}" transform="translate(1 0)"/>`}</svg>`;
 return `<h2 style="position:absolute;top:50px">${t('playlist')}</h2><div class="inner-scroll bf-pl" style="margin-top:41px;height:703px;padding:0 16px 48px">
 ${show.map(q=>{const x=TOPICS.find(o=>o.id===q.id),op=S.open===q.id;return `<section style="background:${q.bg};color:${q.ink}">
  <button class="hd" data-a="open:${q.id}" aria-expanded="${op}"><span class="l"><span style="width:40px;height:40px;flex:none;display:block">${SHP[q.sh](q.sc)}</span><span><b>${t(q.id)}</b><small>${t('clips',x.n)}</small></span></span>${chev(q.ink,op)}</button>
  ${op?PEOPLE.slice(0,x.n).map((pp,i)=>{const on=clk.k===q.id+':'+i&&S.playing;return `<div class="it"><button class="who" data-a="pl:${q.id}:${i}">${av(pp,40)}<span style="min-width:0"><b>${pp.name}</b><small>${L(pp.role)}</small></span></button><span style="display:flex;gap:10px;flex:none;align-items:center"><button data-a="pl:${q.id}:${i}" aria-label="${t(on?'pause':'play')}">${btn(q,on)}</button><button data-a="share:${i}" aria-label="${t('share')}">${keb(q.ink)}</button></span></div>`}).join(''):''}</section>`}).join('')}</div>`};
/* no play bar anywhere until a story has actually been played */
const _pb=playbar;playbar=function(){return window.bfPlayed&&bfPlayed()&&S.playing?_pb():''};
/* onboarding is a fresh start: nothing is selected when it ends */
const clearClip=()=>{const c=window.bfClk&&bfClk();if(c){c.k=null;c.t=0}S.playing=false};
/* review board: helping Mom — plan sheet, clinic finder, and a story playing */
Object.assign(PRESETS,{'help-plan':{s:'home',sheet:'helpplan'},'find-near':{s:'home',near:'93301'},'video-what':{s:'player',mode:'video'},'audio-what':{s:'player',mode:'audio'}});
GROUPS.splice(1,0,['Helping Mom','after onboarding',[['help-plan','How to help your mom'],['find-near','Find screening near me'],['video-what','What is a mammogram? · video'],['audio-what','What is a mammogram? · audio']]]);
const _ldp=load;load=function(id){_ldp(id);
 if(id==='find-near'){const sc=app.querySelector('.scroll'),h=[...app.querySelectorAll('.bf-sec')].pop();if(sc&&h)sc.scrollTop=h.offsetTop-8}
 if((id==='video-what'||id==='audio-what')&&window.bfStart){bfStart('what',0);const c=bfClk();c.t=id==='video-what'?8:13;S.playing=true;render()}};
/* review board: show two people (Me + Mom) on the profile presets */
const _ld=load;load=function(id){_ld(id);if(id==='home-profiles'||id==='home-mom'||id==='why-mom'){PROFILES.length=0;PROFILES.push({ans:{who:'me',age:'age1',fam:'fam1',pay:'pay0',top:['top0','top3']}},{ans:S.ans});ACTIVE=1;render()}};
/* edge fades follow scrolling; topic list starts under a (possibly two-line) banner */
const upd=el=>{if(el&&el.classList&&el.classList.contains('scroll'))el.classList.toggle('bf-up',el.scrollTop>4)};
document.addEventListener('scroll',e=>upd(e.target),true);
const _r=render;render=function(anim){_r(anim);if(!app)return;const sc=app.querySelector('#scr .scroll');
 if(S&&S.s==='topic'){const h=app.querySelector('.hero-topic');if(h&&sc)sc.style.top=(h.offsetTop+h.offsetHeight+16)+'px'}upd(sc)};
/* remember onboarding answers when it finishes */
const _fin=ACT.obnext;ACT.obnext=function(){if((S.ob||0)===5){saveProfile();clearClip()}return _fin()};
const _skip=ACT.obskip;ACT.obskip=function(){saveProfile();clearClip();return _skip()};
/* a review preset that shows the filtered Home */
PRESETS['home-picked']={s:'home',ans:{who:'other',rel:'mom',age:'age2',pay:'pay2',top:['top0','top3','top5']}};
PRESETS['cost-medi']={s:'topic',topic:'cost',ans:{who:'other',rel:'mom',age:'age2',pay:'pay1',top:['top5']}};
PRESETS['why-age']={s:'topic',topic:'why',ans:{who:'other',rel:'mom',age:'age2',fam:'fam0',top:['top1']}};
PRESETS['home-mom']={s:'home',ans:{who:'other',rel:'mom',age:'age3',fam:'fam1',last:'last2',pay:'pay1',top:['top1','top3','top6']}};
PRESETS['home-profiles']={s:'home',ans:{who:'other',rel:'mom',age:'age3',fam:'fam1',last:'last2',pay:'pay1',top:['top1','top3','top6']},sheet:'profiles'};
PRESETS['why-mom']={s:'topic',topic:'why',ans:{who:'other',rel:'mom',age:'age3',fam:'fam1',last:'last2',pay:'pay1',top:['top1','top3','top6']}};
PRESETS['home-find']={s:'home',ans:{who:'other',rel:'mom',age:'age2',pay:'pay2',top:['top0','top3','top5']},near:'93301',scroll:9999};
GROUPS[0][2].push(['home-picked','Home, filtered by picks'],['home-find','Find screening near me'],['home-mom','Home: learning for Mom'],['home-profiles','Switch profiles'],['why-mom','Why do I need one? (for Mom)'],['why-age','Why do I need one? (age 40–49)'],['cost-medi','How much does it cost? (Medi-Cal)']);

if(frameId&&(frameId==='home-picked'||frameId==='home-find'||frameId==='why-age'||frameId==='cost-medi'||frameId==='home-mom'||frameId==='home-profiles'||frameId==='why-mom'||['help-plan','find-near','video-what','audio-what'].includes(frameId))){document.body.classList.add('static','frame-only');document.body.style.background='transparent';mount(document.getElementById('root'));load(frameId)}
else if(frameId&&S)render();
else shell();
})();
