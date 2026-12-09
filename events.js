/* Breast Friends — first event becomes the Community Table Workshop (Cedars-Sinai).
   Loads after home.js. Replaces the card title/time and the workshop detail page for that event. */
(function(){
const E=EVENTS.find(e=>e.id==='ornaments');if(!E)return;
E.title={en:'Community Table Ornament Making Workshop',es:'Taller comunitario de adornos navideños',pa:'ਕਮਿਊਨਿਟੀ ਟੇਬਲ ਸਜਾਵਟ ਵਰਕਸ਼ਾਪ'};
E.time='10:00 AM';E.end='12:00 PM';E.img='workshop-community.jpg';
{const c=EVENTS.find(e=>e.id==='cards'),w=EVENTS.find(e=>e.id==='wreath');if(c)c.img='workshop-ornament-ball.jpg';if(w)w.img='workshop-crafting.jpg'}

const X=(en,es)=>({en,es});
const C={
 when:X('10:00 AM – 12:00 PM PT','10:00 a. m. – 12:00 p. m. (hora del Pacífico)'),
 place:X('Art and Spirituality Center','Art and Spirituality Center'),
 addr:'2215 Truxtun Avenue, Bakersfield, CA 93301',
 rain:X('Outdoor tables, or indoors if it rains','Mesas afuera, o adentro si llueve'),
 host:X('Hosted by Cedars-Sinai','Organizado por Cedars-Sinai'),
 price:X('Free','Gratis'),priceB:X('RSVP encouraged, walk-ins welcome','Se recomienda confirmar; también puedes llegar sin cita'),
 aboutT:X('About this event','Acerca del evento'),
 about:X('A relaxed, hands-on workshop built around three tables, to open up honest talk about women’s health and breast cancer. At each table you’ll sit with healthcare workers, breast cancer survivors and community volunteers, and talk about how screening feels, how it works and how to support someone through it. No lectures and no pressure. Just good conversation and something to make with your hands. Some participants can win merchandise and free mammograms.',
  'Un taller relajado y práctico con tres mesas para hablar con confianza sobre la salud de la mujer y el cáncer de mama. En cada mesa te sentarás con personal de salud, sobrevivientes y voluntarias de la comunidad para hablar de cómo se siente la mamografía, cómo funciona y cómo acompañar a alguien. Sin charlas ni presión. Solo buena conversación y algo para hacer con tus manos. Algunas personas podrán ganar artículos y mamografías gratis.'),
 getT:X('What you’ll get','Qué te llevas'),
 get:[X('Clear, plain-language answers about what a mammogram is really like, from people who do them and people who’ve had them','Respuestas claras sobre cómo es de verdad una mamografía, de quienes las hacen y de quienes se la han hecho'),
  X('A tear-away “Come With Me” invitation to give to someone you want to bring to their next checkup','Una invitación “Ven conmigo” para darle a alguien que quieras acompañar a su próxima revisión'),
  X('A handmade ornament from the craft table','Un adorno hecho a mano en la mesa de manualidades'),
  X('New neighbors who care about the same thing you do','Nuevas vecinas y vecinos a quienes les importa lo mismo que a ti')],
 tablesT:X('The three tables','Las tres mesas'),
 tables:[['#e56296','#f4f1ec',X('Feeling','Sentir'),X('The worries, frustrations and fears that come up around checkups','Las preocupaciones, frustraciones y miedos que surgen con las revisiones')],
  ['#f0fdb5','#1d2567',X('Process','Proceso'),X('What to wear, does it hurt, how long it takes, when results come back','Qué ponerte, si duele, cuánto tarda y cuándo llegan los resultados')],
  ['#9faff8','#1d2567',X('Support','Apoyo'),X('How to show up for a mom, aunt, friend or partner: rides, translation, just being there','Cómo acompañar a una mamá, tía, amiga o pareja: llevarla, traducir o simplemente estar')]],
 whoT:X('Who should come','Quién puede venir'),
 who:X('Everyone. Women and men, parents and grandparents, survivors and caregivers. Middle and high school students are welcome too: come learn, then teach your family. You don’t need any experience with breast cancer to belong here.',
  'Todas y todos. Mujeres y hombres, padres y abuelos, sobrevivientes y cuidadores. También estudiantes de secundaria y preparatoria: ven a aprender y luego enseña a tu familia. No necesitas experiencia con el cáncer de mama para ser parte.'),
 schedT:X('Schedule','Horario'),
 sched:[['10:00',X('Welcome + Breast Health Bingo','Bienvenida + Lotería de salud mamaria')],['10:20',X('Table rotation · 3 rounds of about 20 minutes','Rotación de mesas · 3 rondas de unos 20 minutos')],['11:25',X('Craft + Ask Anything answers','Manualidades + respuestas a tus preguntas')],['11:45',X('Closing: write your “Come With Me” invite','Cierre: escribe tu invitación “Ven conmigo”')],['12:00',X('Wrap up','Despedida')]],
 knowT:X('Good to know','Bueno saber'),
 know:[X('Bilingual volunteers will be there (English / Spanish)','Habrá voluntarias bilingües (inglés / español)'),X('You never have to share anything personal','Nunca tienes que compartir nada personal'),X('This is an educational event. No medical exams happen on site.','Es un evento educativo. No se hacen exámenes médicos en el lugar.'),X('Students under 18: please let a parent or guardian know you’re coming','Estudiantes menores de 18: avisen a su madre, padre o tutor que vendrán')],
 dirs:X('Directions','Cómo llegar')};

const ic={
 cal:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 pin:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 host:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10z"/></svg>',
 tag:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d2567" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.4 1.4 0 0 1 0 2l-6.2 6.2a1.4 1.4 0 0 1-2 0z"/><circle cx="8" cy="8" r="1.4" fill="#1d2567"/></svg>',
 info:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e56296" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg>'};

const css=`
.ev.ew-card{height:274px}
.ev .tx b.ew-title{white-space:normal;font-size:18px;line-height:1.15;margin-bottom:6px;max-width:320px}
.ew-keys{background:var(--pearl);border-radius:20px;padding:6px 16px;margin:12px 0 10px}
.ew-key{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(29,37,103,.08)}
.ew-key:last-child{border-bottom:0}
.ew-key svg{flex:none;margin-top:1px}
.ew-key b{display:block;font-size:15px;font-weight:600;color:var(--nightfall);line-height:1.3}
.ew-key span{display:block;font-size:14px;font-weight:500;color:var(--ink-slate);line-height:1.35;margin-top:2px}
.ew-tables{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.ew-table{border-radius:16px;padding:14px 16px}
.ew-table b{display:block;font-size:16px;font-weight:700;letter-spacing:-.1px}
.ew-table span{display:block;margin-top:3px;font-size:14px;font-weight:500;line-height:1.35;opacity:.85}
.ew-sched{position:relative;margin-top:6px}
.ew-row{position:relative;display:flex;gap:14px;align-items:flex-start;padding-bottom:14px}
.ew-row:not(:last-child)::before{content:"";position:absolute;left:5px;top:16px;bottom:-2px;border-left:2px dashed #f2b8cf}
.ew-row i{flex:none;width:12px;height:12px;margin-top:4px;border-radius:50%;background:#e56296}
.ew-row b{flex:none;width:48px;font-size:15px;font-weight:700;color:var(--nightfall);font-variant-numeric:tabular-nums}
.ew-row span{font-size:15px;font-weight:500;line-height:1.35;color:var(--nightfall)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.addr);
const _ws=V.workshop;
V.workshop=function(){const e=ev();if(e.id!=='ornaments')return _ws();const going=S.going[e.id];
 const key=(i,b,s)=>`<div class="ew-key">${i}<div><b>${b}</b>${s?`<span>${s}</span>`:''}</div></div>`;
 return `<div class="bar-head"><button data-a="back" aria-label="${t('back')}">${img('ic-back-navy.svg',28)}</button><b>${t('workshop')}</b><button data-a="share:event" aria-label="${t('share')}" style="width:28px;height:28px;display:flex;align-items:center;justify-content:center">${img('ic-share-navy.svg',24)}</button></div>
 <div class="scroll" style="top:104px;padding:0 16px 140px">
 ${eventCard(e,'div',true).replace('style="','style="width:358px;')}
 <div class="ew-keys">
  ${key(ic.cal,`${t(e.day)} / ${t(e.dow)}`,L(C.when))}
  ${key(ic.pin,L(C.place),`${C.addr}<br>${L(C.rain)}`)}
  ${key(ic.host,L(C.host))}
  ${key(ic.tag,L(C.price),L(C.priceB))}
 </div>
 <section class="panel"><h3>${L(C.aboutT)}</h3><p>${L(C.about)}</p></section>
 <section class="panel"><h3>${L(C.getT)}</h3>${C.get.map(x=>`<div class="li">${check('#e56296',18)}<span>${L(x)}</span></div>`).join('')}</section>
 <section class="panel"><h3>${L(C.tablesT)}</h3><div class="ew-tables">${C.tables.map(([bg,ink,n,d])=>`<div class="ew-table" style="background:${bg};color:${ink}"><b>${L(n)}</b><span>${L(d)}</span></div>`).join('')}</div></section>
 <section class="panel"><h3>${L(C.whoT)}</h3><p>${L(C.who)}</p></section>
 <section class="panel"><h3>${L(C.schedT)}</h3><div class="ew-sched">${C.sched.map(([tm,l])=>`<div class="ew-row"><i></i><b>${tm}</b><span>${L(l)}</span></div>`).join('')}</div></section>
 <section class="panel"><h3>${L(C.knowT)}</h3>${C.know.map(x=>`<div class="li">${ic.info}<span>${L(x)}</span></div>`).join('')}</section>
 <section class="panel"><h3>${t('whereL')}</h3><div class="li" style="margin:0">${img('ic-pin-navy.svg',18)}<span><b style="font-weight:600">${L(C.place)}</b><br><span style="color:var(--ink-slate)">${C.addr}</span></span></div><a class="chip press" href="${map}" target="_blank" rel="noopener" style="margin-top:14px;background:var(--sand);display:inline-flex;text-decoration:none;color:var(--nightfall)">${L(C.dirs)}</a></section>
 </div>
 <div class="cta-bar">${going?`<button class="cta lime press" data-a="sheet:rsvp">${check('#1d2567',18)}${t('going')}</button>`:`<button class="cta press" data-a="sheet:rsvp">${t('save')}</button>`}</div>`};

/* event card: show the full time range */
const _ec=eventCard;eventCard=function(e,tag,detail){let h=_ec(e,tag,detail);if(e.id==='ornaments')h=h.replace('<span class="tx"><b>','<span class="tx"><b class="ew-title">').replace('class="ev press"','class="ev press ew-card"').replace('inset:'+e.ins,'inset:-10px -46.76% 120px -11.83%').replace(`<span>${detail?`${t(e.day)} / ${t(e.dow)} · ${e.time}`:e.time}</span>`,`<span>${detail?`${t(e.day)} / ${t(e.dow)} · `:''}${e.time} – ${e.end}</span>`);return h};

/* every workshop screen on the board shows this event */
for(const k in PRESETS){const p=PRESETS[k];if(p.s==='workshop'&&p.ev==='cards'){p.ev='ornaments';if(p.going&&p.going.cards){p.going={ornaments:p.going.cards}}}}
for(const g of GROUPS)for(const it of g[2])if(it[0]==='workshop')it[1]='Community Table workshop';
if(frameId&&PRESETS[frameId]&&PRESETS[frameId].s==='workshop'){load(frameId)}
else if(frameId&&S)render();
})();
