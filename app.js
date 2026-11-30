'use strict';
const $=s=>document.querySelector(s),K='elbob_';
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(K+k));return v==null?d:v}catch(e){return d}};
const save=(k,v)=>localStorage.setItem(K+k,JSON.stringify(v));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now()+Math.floor(Math.random()*999);
const S={
 st:load('st',{name:'ELBOB STORE',phone:'01023052470',wa:'201023052470',fb:'https://www.facebook.com/share/1JKPzbseuX/',map:'https://maps.app.goo.gl/pCmHzbxcLQMKkxiN9',pin:'1234',cur:'ج.م',ship:30,slots:'10:00,12:00,14:00,16:00,18:00',hours:'10 ص - 10 م'}),
 cats:load('cats',[{id:1,name:'سماعات',icon:'🎧'},{id:2,name:'جرابات',icon:'📱'},{id:3,name:'شواحن وكابلات',icon:'🔌'},{id:4,name:'باور بانك',icon:'🔋'},{id:5,name:'حماية شاشة',icon:'🛡️'},{id:6,name:'حوامل',icon:'📍'}]),
 prods:load('prods',[
  {id:1,name:'سماعة بلوتوث لاسلكية',cat:1,brand:'JBL',cost:350,price:550,disc:480,stock:12,min:3,desc:'صوت نقي وبطارية تدوم 20 ساعة',img:'',em:'🎧',on:1,sold:0},
  {id:2,name:'شاحن سريع 25 وات',cat:3,brand:'Samsung',cost:150,price:250,disc:0,stock:20,min:5,desc:'شحن سريع مع كابل Type-C',img:'',em:'🔌',on:1,sold:0},
  {id:3,name:'جراب سيليكون',cat:2,brand:'عام',cost:30,price:80,disc:0,stock:2,min:5,desc:'حماية كاملة بألوان متعددة',img:'',em:'📱',on:1,sold:0},
  {id:4,name:'باور بانك 10000',cat:4,brand:'Anker',cost:400,price:650,disc:590,stock:8,min:3,desc:'شاحن متنقل بمنفذين',img:'',em:'🔋',on:1,sold:0}]),
 site:load('site',{}),seo:load('seo',{}),cp:load('cp',[]),cpn:'',svc:load('svc',[{id:1,name:'تغيير شاشة',price:350},{id:2,name:'تغيير بطارية',price:200},{id:3,name:'صيانة شحن',price:150},{id:4,name:'برمجة / سوفت وير',price:100},{id:5,name:'صيانة سماعة',price:120}]),ed:0,users:load('users',[]),me:load('me',null),exp:load('exp',[]),orders:load('orders',[]),books:load('books',[]),cart:load('cart',[]),notes:load('notes',[]),revs:load('revs',[]),admin:false,q:'',cat:0,
};
const persist=()=>['st','cats','prods','orders','books','cart','notes','revs','users','me','exp','site','svc','seo','cp'].forEach(k=>save(k,S[k]));if(window.pushLater)window.pushLater();
const $m=n=>S.st.cur+' '+Number(n||0).toLocaleString('en-US');
const eff=p=>p.disc>0?p.disc:p.price;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)};
const prod=id=>S.prods.find(p=>p.id==id);
const catName=id=>(S.cats.find(c=>c.id==id)||{}).name||'أخرى';
const today=()=>new Date().toISOString().slice(0,10);
const OS=['جديد','قيد التجهيز','تم الشحن','تم التسليم','ملغي','مرتجع'];
const BS=['تم الاستلام','قيد الفحص','بانتظار موافقة العميل','قيد الإصلاح','جاهز للاستلام','تم التسليم','ملغي'];
const wa=t=>`https://wa.me/${S.st.wa}?text=${encodeURIComponent(t)}`;
const note=(t,b)=>{S.notes.unshift({t,b,d:new Date().toLocaleString('ar-EG'),r:0});persist()};
const stars=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
const avg=()=>S.revs.length?S.revs.reduce((a,r)=>a+r.s,0)/S.revs.length:0;
function img(p){return p.img?`<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">`:esc(p.em||'🛍️')}
function card(p){return `<div class="pc"><div class="im">${img(p)}</div><div class="bd"><h3>${esc(p.name)}</h3><span class="mut">${esc(p.brand)}</span>
<div class="pr">${$m(eff(p))}${p.disc>0?`<span class="old">${$m(p.price)}</span>`:''}</div>
${p.stock>0?`<button onclick="add(${p.id})">أضف للسلة 🛒</button>`:'<span class="low">نفد المخزون</span>'}</div></div>`}
function contact(){const s=S.st;return `<div class="row"><a class="btn g" href="${wa(S.st.waMsg||'مرحبا')}" target="_blank" rel="noopener">واتساب</a><a class="btn" href="${esc(s.fb)}" target="_blank" rel="noopener">فيسبوك</a><a class="btn l" href="${esc(s.map)}" target="_blank" rel="noopener">📍 الموقع</a><a class="btn l" href="tel:${esc(s.phone)}">اتصال</a></div>`}
// ---------- customer views ----------
const V={};
V.home=()=>{const best=[...S.prods].filter(p=>p.on).sort((a,b)=>b.sold-a.sold).slice(0,4);
 return `<div class="hero"><h2 style="margin:0">أهلاً بك في ${esc(S.st.name)}</h2><p>اكسسوارات الهواتف وحجز الصيانة · ${esc(S.st.hours)}</p><br>${contact()}</div>
<div class="chips">${S.cats.map(c=>`<button onclick="S.cat=${c.id};go('products')">${esc(c.icon)} ${esc(c.name)}</button>`).join('')}</div>
<h2>الأكثر مبيعاً / وصل حديثاً</h2><div class="grid">${best.map(card).join('')}</div>
<h2>تقييمات العملاء ${S.revs.length?`<span class="star">${stars(avg())}</span>`:''}</h2>
${S.revs.slice(0,5).map(r=>`<div class="card"><b>${esc(r.n)}</b> <span class="star">${stars(r.s)}</span><p>${esc(r.t)}</p></div>`).join('')||'<p class="mut">كن أول من يقيّم</p>'}
<div class="card" style="${S.st.rev=='0'?'display:none':''}"><h3>أضف تقييمك</h3><label>الاسم</label><input id="rn"><label>التقييم</label><select id="rs"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select><label>رأيك</label><textarea id="rt"></textarea><button class="w" onclick="addRev()">إرسال</button></div>`};
V.products=()=>{const l=S.prods.filter(p=>p.on&&(!S.cat||p.cat==S.cat)&&(p.name+p.brand).toLowerCase().includes(S.q.toLowerCase()));
 return `<input id="q" type="search" placeholder="ابحث عن منتج..." value="${esc(S.q)}" oninput="S.q=this.value;list()"><div class="chips"><button class="${!S.cat?'on':''}" onclick="S.cat=0;render()">الكل</button>${S.cats.map(c=>`<button class="${S.cat==c.id?'on':''}" onclick="S.cat=${c.id};render()">${esc(c.name)}</button>`).join('')}</div><div id="pl" class="grid">${l.map(card).join('')||'<p class="mut">لا توجد نتائج</p>'}</div>`};
window.list=()=>{const l=S.prods.filter(p=>p.on&&(!S.cat||p.cat==S.cat)&&(p.name+p.brand).toLowerCase().includes(S.q.toLowerCase()));$('#pl').innerHTML=l.map(card).join('')||'<p class="mut">لا توجد نتائج</p>'};
V.cart=()=>{if(!S.cart.length)return '<h2>السلة</h2><p class="mut">السلة فارغة</p>';
 const sub=S.cart.reduce((a,i)=>a+eff(prod(i.id))*i.q,0);
 return `<h2>السلة</h2>${S.cart.map(i=>{const p=prod(i.id);return `<div class="card row"><div><b>${esc(p.name)}</b><br><span class="mut">${$m(eff(p))}</span></div><div class="row"><button class="l btn" onclick="qty(${i.id},-1)">−</button><b>${i.q}</b><button class="l btn" onclick="qty(${i.id},1)">+</button></div></div>`}).join('')}
<div class="card"><div class="row"><span>المجموع</span><b>${$m(sub)}</b></div><div class="row"><span>الشحن (للتوصيل)</span><b>${$m(S.st.ship)}</b></div></div>
<div class="card"><h3>إتمام الطلب (الدفع عند الاستلام)</h3><label>الاسم *</label><input id="on"><label>الهاتف *</label><input id="op" type="tel"><label>الاستلام</label><select id="om"><option value="d">توصيل للعنوان</option><option value="p">استلام من الفرع</option></select><label>العنوان</label><textarea id="oa"></textarea><button class="g w" onclick="order()">تأكيد الطلب</button></div>`};
V.repair=()=>`<h2>🔧 حجز صيانة</h2><div class="card"><label>الاسم *</label><input id="bn"><label>الهاتف *</label><input id="bp" type="tel"><label>الجهاز والماركة والموديل *</label><input id="bd" placeholder="مثال: سماعة JBL / موبايل Samsung A54">
<label>نوع العطل</label><select id="bi">${['شاشة','بطارية','شحن','برمجة','ماء','كاميرا','سماعة / صوت','أخرى'].map(x=>`<option>${x}</option>`).join('')}</select><label>وصف العطل</label><textarea id="bx"></textarea>
<label>اليوم *</label><input id="bt" type="date" min="${today()}"><label>الموعد</label><select id="bs">${S.st.slots.split(',').map(x=>`<option>${esc(x.trim())}</option>`).join('')}</select>
<label>الخدمة</label><select id="bv"><option>زيارة الفرع</option><option>استلام الجهاز من العميل</option></select><button class="g w" onclick="book()">تأكيد الحجز</button></div>`;
V.me=()=>{const mine=S.orders.slice(0,10),mb=S.books.slice(0,10);
 return `<h2>حسابي</h2><div class="card"><h3>تواصل معنا</h3><br>${contact()}</div><div id="inst"></div>
<h2>🔔 الإشعارات</h2>${S.notes.slice(0,6).map(n=>`<div class="card"><b>${esc(n.t)}</b><p>${esc(n.b)}</p><span class="mut">${esc(n.d)}</span></div>`).join('')||'<p class="mut">لا توجد إشعارات</p>'}
<h2>طلباتي</h2>${mine.map(o=>`<div class="card row"><span>#${o.no} · ${$m(o.total)}</span><span class="tag">${esc(o.status)}</span></div>`).join('')||'<p class="mut">لا توجد طلبات</p>'}
<h2>حجوزاتي</h2>${mb.map(b=>`<div class="card row"><span>#${b.no} · ${esc(b.date)} ${esc(b.slot)}</span><span class="tag">${esc(b.status)}</span></div>`).join('')||'<p class="mut">لا توجد حجوزات</p>'}
<p class="mut" style="margin-top:16px"><a href="#/privacy">سياسة الخصوصية</a></p>`};
V.privacy=()=>`<h2>الخصوصية والشروط</h2><div class="card"><p>نستخدم بياناتك (الاسم والهاتف والعنوان) فقط لتنفيذ طلبك أو حجزك والتواصل معك. لا نشارك بياناتك مع أي طرف آخر. الاسترجاع حسب سياسة المتجر، وللاستفسار تواصل معنا عبر واتساب.</p></div>`;
// ---------- customer actions ----------
window.add=id=>{const i=S.cart.find(x=>x.id==id);if(i)i.q++;else S.cart.push({id,q:1});persist();nav();toast('تمت الإضافة للسلة')};
window.qty=(id,d)=>{const i=S.cart.find(x=>x.id==id);i.q+=d;if(i.q<1)S.cart=S.cart.filter(x=>x.id!=id);persist();render()};
window.addRev=()=>{const n=$('#rn').value.trim(),t=$('#rt').value.trim();if(!n||!t)return toast('اكتب الاسم والرأي');S.revs.unshift({n,t,s:+$('#rs').value});persist();toast('شكراً لتقييمك');render()};
window.order=()=>{const n=$('#on').value.trim(),p=$('#op').value.trim();if(!n||!p)return toast('الاسم والهاتف مطلوبان');
 const del=$('#om').value=='d',ad=$('#oa').value.trim();if(del&&!ad)return toast('أدخل العنوان');
 const items=S.cart.map(i=>{const x=prod(i.id);return{id:x.id,name:x.name,q:i.q,cost:x.cost,sale:eff(x)}});
 const sub=items.reduce((a,i)=>a+i.sale*i.q,0),o={id:uid(),no:S.orders.length+1001,name:n,phone:p,addr:del?ad:'استلام من الفرع',items,ship:del?+S.st.ship:0,total:sub+(del?+S.st.ship:0),status:'جديد',date:new Date().toISOString(),note:''};
 items.forEach(i=>{const x=prod(i.id);x.stock=Math.max(0,x.stock-i.q);x.sold+=i.q});
 S.orders.unshift(o);S.cart=[];persist();nav();
 window.open(wa(`طلب جديد #${o.no}\nالاسم: ${n}\nالهاتف: ${p}\n${items.map(i=>`- ${i.name} × ${i.q}`).join('\n')}\nالإجمالي: ${o.total} ${S.st.cur}\nالعنوان: ${o.addr}`),'_blank');
 toast('تم تسجيل طلبك رقم '+o.no);go('me')};
window.book=()=>{const g=i=>$('#'+i).value.trim(),n=g('bn'),p=g('bp'),d=g('bd'),t=g('bt');if(!n||!p||!d||!t)return toast('أكمل الحقول المطلوبة');
 const b={id:uid(),no:S.books.length+501,name:n,phone:p,device:d,issue:g('bi'),desc:g('bx'),date:t,slot:g('bs'),svc:g('bv'),status:'تم الاستلام',price:0,parts:0};
 S.books.unshift(b);persist();window.open(wa(`حجز صيانة #${b.no}\nالاسم: ${n}\nالهاتف: ${p}\nالجهاز: ${d}\nالعطل: ${b.issue} ${b.desc}\nالموعد: ${t} ${b.slot}\nالخدمة: ${b.svc}`),'_blank');toast('تم الحجز رقم '+b.no);go('me')};
// ---------- admin ----------
const A={};
A.login=()=>`<h2>دخول المالك</h2><div class="card"><div class="warn">النسخة التجريبية: الرمز الافتراضي 1234 ويُحفظ على هذا الجهاز فقط.</div><label>الرمز السري</label><input id="pin" type="password" inputmode="numeric"><button class="w" onclick="if($('#pin').value==S.st.pin){S.admin=true;go('admin')}else toast('رمز خاطئ')">دخول</button></div>`;
A.dash=()=>{const ok=S.orders.filter(o=>!['ملغي','مرتجع'].includes(o.status)),td=ok.filter(o=>o.date.slice(0,10)==today());
 const profit=ok.reduce((a,o)=>a+o.items.reduce((s,i)=>s+(i.sale-i.cost)*i.q,0),0),rep=S.books.filter(b=>b.status=='تم التسليم').reduce((a,b)=>a+(+b.price-+b.parts),0),low=S.prods.filter(p=>p.stock<=p.min);
 return `${at()}<div class="stats"><div class="stat"><b>${$m(td.reduce((a,o)=>a+o.total,0))}</b>مبيعات اليوم</div><div class="stat"><b>${S.orders.filter(o=>o.status=='جديد').length}</b>طلبات جديدة</div><div class="stat"><b>${S.books.filter(b=>b.date==today()).length}</b>حجوزات اليوم</div><div class="stat"><b>${$m(ok.reduce((a,o)=>a+o.total,0))}</b>إجمالي المبيعات</div><div class="stat"><b>${$m(profit)}</b>ربح المنتجات</div><div class="stat"><b>${$m(rep)}</b>ربح الصيانة</div></div>
<h2>منتجات قاربت على النفاد</h2>${low.map(p=>`<div class="card row"><span>${esc(p.name)}</span><span class="low">${p.stock} متبقي</span></div>`).join('')||'<p class="mut">لا يوجد</p>'}
<h2>الأكثر مبيعاً</h2>${[...S.prods].sort((a,b)=>b.sold-a.sold).slice(0,5).map(p=>`<div class="card row"><span>${esc(p.name)}</span><b>${p.sold}</b></div>`).join('')}`};
function at(){const t=[['dash','الرئيسية'],['prods','المنتجات'],['orders','الطلبات'],['books','الصيانة'],['set','الإعدادات']];const c=(H.split('/')[1]||'dash');
 return `<div class="chips">${t.map(x=>`<button class="${c==x[0]?'on':''}" onclick="go('admin/${x[0]}')">${x[1]}</button>`).join('')}</div>`}
A.prods=()=>`${at()}<button class="w g" onclick="go('admin/edit/0')">+ إضافة منتج</button><br><br>${S.prods.map(p=>`<div class="card row"><span>${esc(p.em)} ${esc(p.name)}<br><span class="mut">${$m(eff(p))} · مخزون ${p.stock} ${p.on?'':'· مخفي'}</span></span><button class="l btn" onclick="go('admin/edit/${p.id}')">تعديل</button></div>`).join('')}`;
A.edit=id=>{const p=prod(id)||{name:'',cat:S.cats[0]?.id,brand:'',cost:0,price:0,disc:0,stock:0,min:3,desc:'',img:'',em:'🛍️',on:1};
 const f=(i,l,v,t='text')=>`<label>${l}</label><input id="${i}" type="${t}" value="${esc(v)}">`;
 return `<h2>${id?'تعديل':'إضافة'} منتج</h2><div class="card">${f('pn','الاسم',p.name)}<label>الوصف</label><textarea id="pd">${esc(p.desc)}</textarea>
<label>التصنيف</label><select id="pc">${S.cats.map(c=>`<option value="${c.id}" ${c.id==p.cat?'selected':''}>${esc(c.name)}</option>`).join('')}</select>${f('pb','الماركة',p.brand)}${f('pe','أيقونة (إيموجي)',p.em)}
${f('pco','سعر الشراء',p.cost,'number')}${f('pp','سعر البيع',p.price,'number')}${f('pdi','سعر الخصم (0 = بدون)',p.disc,'number')}${f('ps','الكمية',p.stock,'number')}${f('pm','حد التنبيه',p.min,'number')}
<label>صورة من المعرض</label><input type="file" accept="image/*" onchange="pick(this)"><div id="pv">${p.img?`<img src="${p.img}" width="80">`:''}</div>
<label><input type="checkbox" id="pa" ${p.on?'checked':''} style="width:auto;min-height:0"> ظاهر للعملاء</label><br><div class="row"><button class="g" onclick="saveP(${id})">حفظ</button>${id?`<button class="r" onclick="delP(${id})">حذف</button>`:''}<button class="l btn" onclick="go('admin/prods')">رجوع</button></div></div>`};
let IMG='';
window.pick=el=>{const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,500/i.width);c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);IMG=c.toDataURL('image/jpeg',.75);$('#pv').innerHTML=`<img src="${IMG}" width="80">`};i.src=r.result};r.readAsDataURL(f)};
window.saveP=id=>{const g=i=>$('#'+i).value,n=g('pn').trim();if(!n)return toast('الاسم مطلوب');
 const d={name:n,desc:g('pd'),cat:+g('pc'),brand:g('pb'),em:g('pe'),cost:+g('pco'),price:+g('pp'),disc:+g('pdi'),stock:+g('ps'),min:+g('pm'),on:$('#pa').checked?1:0};
 if(id){const p=prod(id);Object.assign(p,d);if(IMG)p.img=IMG}else S.prods.unshift({id:uid(),img:IMG,sold:0,...d});IMG='';persist();toast('تم الحفظ');go('admin/prods')};
window.delP=id=>{if(confirm('حذف المنتج؟')){S.prods=S.prods.filter(p=>p.id!=id);persist();go('admin/prods')}};
A.orders=()=>`${at()}${S.orders.map(o=>`<div class="card"><div class="row"><b>#${o.no} · ${esc(o.name)}</b><b>${$m(o.total)}</b></div><p class="mut">${esc(o.phone)} · ${esc(o.addr)}<br>${o.items.map(i=>esc(i.name)+'×'+i.q).join('، ')}</p>
<select onchange="setO(${o.id},this.value)">${OS.map(s=>`<option ${s==o.status?'selected':''}>${s}</option>`).join('')}</select><a class="btn l" href="tel:${esc(o.phone)}">اتصال</a> <button class="l btn" onclick="window.print()">🖨️ فاتورة</button></div>`).join('')||'<p class="mut">لا توجد طلبات</p>'}`;
window.setO=(id,s)=>{const o=S.orders.find(x=>x.id==id);if((s=='ملغي'||s=='مرتجع')&&!['ملغي','مرتجع'].includes(o.status))o.items.forEach(i=>{const p=prod(i.id);if(p){p.stock+=i.q;p.sold-=i.q}});o.status=s;note('تحديث طلبك #'+o.no,'حالة الطلب الآن: '+s);persist();toast('تم التحديث')};
A.books=()=>`${at()}${S.books.map(b=>`<div class="card"><div class="row"><b>#${b.no} · ${esc(b.name)}</b><span class="tag">${esc(b.date)} ${esc(b.slot)}</span></div><p class="mut">${esc(b.phone)} · ${esc(b.device)}<br>${esc(b.issue)} ${esc(b.desc)} · ${esc(b.svc)}</p>
<select onchange="setB(${b.id},'status',this.value)">${BS.map(s=>`<option ${s==b.status?'selected':''}>${s}</option>`).join('')}</select><label>سعر الإصلاح</label><input type="number" value="${b.price}" onchange="setB(${b.id},'price',+this.value)"><label>تكلفة القطع</label><input type="number" value="${b.parts}" onchange="setB(${b.id},'parts',+this.value)"></div>`).join('')||'<p class="mut">لا توجد حجوزات</p>'}`;
window.setB=(id,k,v)=>{const b=S.books.find(x=>x.id==id);b[k]=v;if(k=='status')note('تحديث حجز الصيانة #'+b.no,'الحالة الآن: '+v);persist();toast('تم الحفظ')};
A.set=()=>{const s=S.st,f=(k,l,t='text')=>`<label>${l}</label><input id="s_${k}" type="${t}" value="${esc(s[k])}">`;
 return `${at()}<div class="card"><h3>بيانات المتجر</h3>${f('name','الاسم')}${f('phone','الهاتف')}${f('wa','واتساب (بصيغة دولية 20...)')}${f('fb','رابط فيسبوك')}${f('map','رابط الموقع')}${f('hours','ساعات العمل')}${f('desc','وصف المركز')}${f('waMsg','رسالة واتساب الافتراضية')}${f('delivery','نص التوصيل')}${f('returns','سياسة الاسترجاع والاستبدال')}${f('freeShip','حد الشحن المجاني (0 = بدون)','number')}<label>السماح للعملاء بالتقييم</label><select id="s_rev"><option value="1" ${S.st.rev!='0'?'selected':''}>نعم</option><option value="0" ${S.st.rev=='0'?'selected':''}>لا</option></select>${f('ship','سعر الشحن','number')}${f('cur','العملة')}${f('slots','مواعيد الصيانة (مفصولة بفاصلة)')}<button class="w" onclick="saveS()">حفظ</button></div>
<div class="card"><h3>تغيير كلمة مرور المالك</h3><label>كلمة المرور الحالية</label><input id="pw0" type="password"><label>الجديدة (4 أحرف على الأقل)</label><input id="pw1" type="password"><label>تأكيد الجديدة</label><input id="pw2" type="password"><button class="w" onclick="chgPw()">تغيير كلمة المرور</button></div><div class="card"><h3>التصنيفات</h3>${S.cats.map(c=>`<div class="row"><span class="ci">${ctile(c,36)} ${esc(c.name)}</span><span><button class="l btn" onclick="editCat(${c.id})">تغيير الأيقونة</button> <button class="r btn" onclick="delC(${c.id})">حذف</button></span></div>`).join('')}<label>تصنيف جديد</label><input id="cn" placeholder="الاسم"><label class="upl"><input type="file" accept="image/*" hidden onchange="catIcon(this)">+ اختيار أيقونة من الاستوديو</label><div id="cpv"></div><button class="g w" onclick="addC()">إضافة</button></div>
<div class="card"><h3>إشعار للعملاء</h3><input id="nt" placeholder="العنوان"><textarea id="nb" placeholder="النص"></textarea><button class="w" onclick="note($('#nt').value,$('#nb').value);toast('تم الإرسال')">إرسال</button><p class="mut">يظهر في مركز الإشعارات على هذا الجهاز فقط (الإشعارات الحقيقية تحتاج خادم).</p></div>
<div class="card"><h3>نسخ احتياطي</h3><button class="l btn w" onclick="bk()">تنزيل نسخة</button><br><br><input type="file" accept=".json" onchange="rs(this)"></div><button class="l btn w" onclick="S.admin=false;save('adm',0);go('home')">خروج</button>`};
window.saveS=()=>{Object.keys(S.st).forEach(k=>{const e=$('#s_'+k);if(e)S.st[k]=e.type=='number'?+e.value:e.value});persist();toast('تم الحفظ');nav()};
window.addC=()=>{const n=$('#cn').value.trim();if(!n)return;S.cats.push({id:uid(),name:n,icon:$('#ci').value||'📦'});persist();render()};
window.delC=id=>{S.cats=S.cats.filter(c=>c.id!=id);persist();render()};
window.bk=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(localStorage)],{type:'application/json'}));a.download='elbob-backup.json';a.click()};
window.rs=el=>{const r=new FileReader();r.onload=()=>{const d=JSON.parse(r.result);Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));location.reload()};r.readAsText(el.files[0])};
// ---------- router ----------
let H=location.search.includes('admin')?'admin':'home';window.go=h=>{H=h;render()};
function nav(){const h=H.split('/')[0],n=S.cart.reduce((a,i)=>a+i.q,0),un=S.notes.filter(x=>!x.r).length;
 if(h=='admin'){$('#nav').innerHTML='';$('#top').innerHTML=`<span>لوحة المالك</span><a href="#/home" style="color:#fff">المتجر</a>`;return}
 $('#top').innerHTML=`<span>${esc(S.st.name)}</span><span id="ib" style="display:none"><button onclick="inst()" style="background:#fff;color:#1D4ED8;min-height:34px;padding:4px 12px">تثبيت</button></span>`;
 if(window.DP)$('#ib').style.display='';
 $('#nav').innerHTML=[['home','🏠','الرئيسية'],['products','🛍️','المنتجات'],['cart','🛒','السلة',n],['repair','🔧','الصيانة'],['me','👤','حسابي',un]].map(x=>`<a href="#/${x[0]}" class="${h==x[0]?'on':''}"><b>${x[1]}</b>${x[2]}${x[3]?`<i>${x[3]}</i>`:''}</a>`).join('')}
function render(){const p=H.split('/');let html;
 if(p[0]=='admin')html=!S.admin?A.login():(A[p[1]=='edit'?'edit':p[1]||'dash']||A.dash)(p[2]);
 else html=(V[p[0]]||V.home)();
 $('#app').innerHTML=html;nav();if(p[0]=='me'){S.notes.forEach(n=>n.r=1);persist();setTimeout(nav,50);const e=$('#inst');if(e&&/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone)e.innerHTML='<div class="warn">للتثبيت على آيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</div>'}
 scrollTo(0,0)}


// ======= v2: login, accounts, new design =======
const GR=['linear-gradient(135deg,#6366f1,#4338ca)','linear-gradient(135deg,#f472b6,#c026d3)','linear-gradient(135deg,#fbbf24,#ea580c)','linear-gradient(135deg,#34d399,#0f766e)','linear-gradient(135deg,#38bdf8,#2563eb)','linear-gradient(135deg,#a78bfa,#7e22ce)'];
const gr=id=>GR[Math.max(0,S.cats.findIndex(c=>c.id==id))%6];
const need=b=>{if(S.me&&S.me.verified)return 0;LG.back=b;go('login');toast('سجّل دخولك أولاً');return 1};
let LG={step:0,code:'',exp:0,name:'',phone:'',back:'me'};
card=function(p){const pc=p.disc>0?Math.round((p.price-p.disc)/p.price*100):0;return `<div class="pc"><div class="im" style="background:${gr(p.cat)}">${p.img?`<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">`:esc(p.em)}${pc?`<span class="bdg">خصم ${pc}%</span>`:''}</div><div class="bd"><h3>${esc(p.name)}</h3><span class="mut">${esc(p.brand)}</span><div class="row"><div class="pr">${$m(eff(p))}${p.disc>0?`<br><span class="old">${$m(p.price)}</span>`:''}</div>${p.stock>0?`<button class="plus" onclick="add(${p.id})">+</button>`:'<span class="low">نفد</span>'}</div></div></div>`};
contact=function(){const s=S.st;return `<div class="row ct"><a class="btn g" href="${wa(S.st.waMsg||'مرحبا')}" target="_blank" rel="noopener">تواصل واتساب</a><a class="btn fb" href="${esc(s.fb)}" target="_blank" rel="noopener">صفحتنا فيسبوك</a><a class="btn l" href="${esc(s.map)}" target="_blank" rel="noopener">📍 موقعنا</a><a class="btn dk" href="tel:${esc(s.phone)}">اتصل بنا</a></div>`};
V.home=()=>{const best=[...S.prods].filter(p=>p.on).sort((a,b)=>b.sold-a.sold).slice(0,4),deals=S.prods.filter(p=>p.on&&p.disc>0).slice(0,3);
 return `<div class="hero2"><span class="tag2">صيانة سماعات وإكسسوارات الهواتف</span><h1>كل ما يحتاجه هاتفك في مكان واحد</h1><p>سماعات، شواحن، جرابات وحمايات شاشة، مع خدمة صيانة على يد فنيين متخصصين.</p><br><div class="row" style="justify-content:flex-start"><button class="wb" onclick="go('products')">تسوّق الآن ←</button><button class="dk" onclick="go('repair')">احجز صيانة 🔧</button></div></div>
<h2>تواصل مع ${esc(S.st.name)}</h2><p class="mut">${esc(S.st.hours)}</p>${contact()}
<h2>تسوّق بالتصنيف</h2><div class="chips cats">${S.cats.map(c=>`<a onclick="S.cat=${c.id};go('products')"><span style="background:${gr(c.id)}">${esc(c.icon)}</span>${esc(c.name)}</a>`).join('')}</div>
${deals.length?`<h2>عروض اليوم</h2><div class="grid">${deals.map(card).join('')}</div>`:''}<h2>الأكثر مبيعاً</h2><div class="grid">${best.map(card).join('')}</div>
<div class="banner"><h2>هاتفك تعبان؟ احجزه ونصلحه في نفس اليوم</h2><p>شاشة، بطارية، شحن، برمجة، وتابع حالة الجهاز خطوة بخطوة.</p><br><button class="wb" onclick="go('repair')">احجز موعد صيانة ←</button></div>
<h2>⭐ تقييمات العملاء ${S.revs.length?stars(avg()):''}</h2>${S.revs.slice(0,5).map(r=>`<div class="card"><b>${esc(r.n)}</b> <span class="star">${stars(r.s)}</span><p>${esc(r.t)}</p></div>`).join('')||'<p class="mut">كن أول من يقيّمنا</p>'}
<div class="card"><label>الاسم</label><input id="rn" value="${esc(S.me?S.me.name:'')}"><label>التقييم</label><select id="rs"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select><label>رأيك</label><textarea id="rt"></textarea><button class="w" onclick="addRev()">إرسال التقييم</button></div>`};
V.login=()=>LG.step==0?`<h2>تسجيل الدخول</h2><div class="card"><label>الاسم الحقيقي بالكامل *</label><input id="ln" value="${esc(LG.name)}" autocomplete="name"><label>رقم الهاتف (واتساب) *</label><input id="lp" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" value="${esc(LG.phone)}"><button class="w" onclick="sendCode()">إرسال كود الدخول على واتساب</button><p class="mut">سيتم استخدام اسمك ورقمك تلقائياً في طلباتك وحجوزاتك.</p></div>`
:`<h2>أدخل الكود</h2><div class="card"><div class="warn">نسخة تجريبية: الزر يفتح واتساب برسالة فيها الكود. التحقق الحقيقي من الرقم يحتاج ربط خادم (WhatsApp Business API).</div><a class="btn g w" target="_blank" rel="noopener" href="https://wa.me/2${LG.phone}?text=${encodeURIComponent('كود الدخول لـ '+S.st.name+': '+LG.code)}">فتح واتساب واستلام الكود</a><br><br><label>الكود (4 أرقام)</label><input id="lc" inputmode="numeric" maxlength="4"><button class="g w" onclick="checkCode()">تأكيد</button><br><br><button class="l btn w" onclick="LG.step=0;render()">تعديل الرقم</button></div>`;
window.sendCode=()=>{const n=$('#ln').value.trim().replace(/\s+/g,' '),p=$('#lp').value.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632);
 if(n.split(' ').length<2||n.length<6)return toast('اكتب الاسم الحقيقي (اسمين على الأقل)');
 if(!/^01[0125]\d{8}$/.test(p))return toast('رقم الهاتف غير صحيح');
 const u=S.users.find(x=>x.phone==p);if(u&&u.blocked)return toast('هذا الحساب موقوف');
 LG={...LG,step:1,name:n,phone:p,code:String(1000+Math.floor(Math.random()*9000)),exp:Date.now()+300000};render()};
window.checkCode=()=>{if(Date.now()>LG.exp)return toast('انتهت صلاحية الكود');if($('#lc').value.trim()!=LG.code)return toast('الكود غير صحيح');
 let u=S.users.find(x=>x.phone==LG.phone);if(!u){u={id:uid(),phone:LG.phone,joined:new Date().toISOString(),blocked:0};S.users.push(u)}u.name=LG.name;S.me={id:u.id,name:u.name,phone:u.phone};persist();toast('أهلاً '+u.name);const b=LG.back;if(S.st.owner&&u.email==S.st.owner){LG.step=2;return render()}LG.step=0;go(b)};
V.cart=()=>{if(!S.cart.length)return '<h2>السلة</h2><p class="mut">السلة فارغة</p>';const sub=S.cart.reduce((a,i)=>a+eff(prod(i.id))*i.q,0);
 return `<h2>السلة</h2>${S.cart.map(i=>{const p=prod(i.id);return `<div class="card row"><div><b>${esc(p.name)}</b><br><span class="mut">${$m(eff(p))}</span></div><div class="row"><button class="l btn" onclick="qty(${i.id},-1)">−</button><b>${i.q}</b><button class="l btn" onclick="qty(${i.id},1)">+</button></div></div>`}).join('')}
<div class="card"><div class="row"><span>المجموع</span><b>${$m(sub)}</b></div><div class="row"><span>الشحن (للتوصيل)</span><b>${$m(S.st.ship)}</b></div></div>
<div class="card"><h3>إتمام الطلب (الدفع عند الاستلام)</h3>${S.me?`<p>الطلب باسم <b>${esc(S.me.name)}</b> · ${esc(S.me.phone)}</p>`:'<div class="warn">سجّل دخولك لإتمام الطلب</div>'}<label>الاستلام</label><select id="om"><option value="d">توصيل للعنوان</option><option value="p">استلام من الفرع</option></select><label>العنوان</label><textarea id="oa"></textarea><button class="g w" onclick="order()">تأكيد الطلب</button></div>`};
window.order=()=>{if(need('cart'))return;const del=$('#om').value=='d',ad=$('#oa').value.trim();if(del&&!ad)return toast('أدخل العنوان');
 const items=S.cart.map(i=>{const x=prod(i.id);return{id:x.id,name:x.name,q:i.q,cost:x.cost,sale:eff(x)}}),sub=items.reduce((a,i)=>a+i.sale*i.q,0),sh=del&&!(+S.st.freeShip&&sub>=+S.st.freeShip)?+S.st.ship:0;
 const o={id:uid(),no:S.orders.length+1001,uid:S.me.id,name:S.me.name,phone:S.me.phone,email:S.me.email,addr:del?ad:'استلام من الفرع',items,ship:sh,total:sub+sh,status:'جديد',date:new Date().toISOString(),note:''};
 items.forEach(i=>{const x=prod(i.id);x.stock=Math.max(0,x.stock-i.q);x.sold+=i.q});S.orders.unshift(o);S.cart=[];persist();note('تم استلام طلبك #'+o.no,'الإجمالي '+o.total+' '+S.st.cur);
 window.open(wa(`طلب جديد #${o.no}\nالاسم: ${o.name}\nالهاتف: ${o.phone}\n${items.map(i=>`- ${i.name} × ${i.q}`).join('\n')}\nالإجمالي: ${o.total} ${S.st.cur}\nالعنوان: ${o.addr}`),'_blank');toast('تم تسجيل طلبك رقم '+o.no);go('me')};
const R={dt:'موبايل',is:'شاشة مكسورة',sl:'',sv:'زيارة الفرع',im:[]};
const ISS=[['شاشة مكسورة','📱'],['بطارية','🔋'],['مشكلة شحن','⚡'],['برمجة / سوفت وير','💾'],['كاميرا','📷'],['تلف بسبب الماء','💧'],['عطل آخر','🔧']];
window.pk=(el,k,v)=>{R[k]=v;[...el.parentNode.children].forEach(c=>c.classList.remove('on'));el.classList.add('on')};
const ch=(k,v)=>`<button type="button" class="cp ${R[k]==v?'on':''}" onclick="pk(this,'${k}','${v}')">${v}</button>`;
const shrink=(f,cb,w=500)=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,w/i.width);c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7))};i.src=r.result};r.readAsDataURL(f)};
window.bph=el=>{R.im=[];$('#bpv').innerHTML='';[...el.files].slice(0,3).forEach(f=>shrink(f,d=>{R.im.push(d);$('#bpv').innerHTML+=`<img src="${d}" width="56">`}))};
V.repair=()=>{const sl=S.st.slots.split(',').map(x=>x.trim());if(!R.sl)R.sl=sl[0];
 return `<div class="row"><h2>حجز صيانة</h2><a class="mut" onclick="go('me')">حجوزاتي</a></div><p class="mut">املأ البيانات واحنا نتولى الباقي</p>
<div class="card"><h3>بياناتك</h3>${S.me?`<p>${esc(S.me.name)} · ${esc(S.me.phone)}</p>`:'<div class="warn">سجّل دخولك قبل تأكيد الحجز</div>'}</div>
<div class="card"><h3>بيانات الجهاز</h3><label>نوع الجهاز</label><div class="chips">${['موبايل','تابلت','ساعة ذكية','سماعة'].map(x=>ch('dt',x)).join('')}</div><label>الماركة</label><select id="bb">${['Apple','Samsung','Xiaomi','Oppo','Huawei','أخرى'].map(x=>`<option>${x}</option>`).join('')}</select><label>الموديل *</label><input id="bm" placeholder="مثال: iPhone 13 Pro"></div>
<div class="card"><h3>المشكلة</h3><div class="grid2">${ISS.map(i=>`<button type="button" class="it ${R.is==i[0]?'on':''}" onclick="pk(this,'is','${i[0]}')">${i[1]} ${i[0]}</button>`).join('')}</div><label>وصف المشكلة</label><textarea id="bx" placeholder="متى بدأت وما الذي جربته"></textarea><label>صور الجهاز (حتى 3)</label><input type="file" accept="image/*" multiple onchange="bph(this)"><div id="bpv"></div></div>
<div class="card"><h3>الموعد</h3><label>التاريخ</label><input id="bt" type="date" min="${today()}" value="${today()}"><label>الوقت</label><div class="chips">${sl.map(x=>ch('sl',x)).join('')}</div><label>طريقة التسليم</label><div class="chips">${['زيارة الفرع','شحن الجهاز للمركز'].map(x=>ch('sv',x)).join('')}</div></div>
<button class="g w" onclick="book()">تأكيد حجز الصيانة ✓</button><p class="mut">التكلفة تُقدَّر بعد الفحص ولن يبدأ الإصلاح قبل موافقتك على السعر.</p>`};
window.book=()=>{if(need('repair'))return;const g=i=>$('#'+i).value.trim(),m=g('bm'),t=g('bt');if(!m||!t)return toast('اكتب الموديل واختر اليوم');
 const b={id:uid(),no:'REP-'+uid().toString(36).toUpperCase().slice(-6),uid:S.me.id,name:S.me.name,phone:S.me.phone,email:S.me.email,device:R.dt+' '+g('bb')+' '+m,issue:R.is,desc:g('bx'),date:t,slot:R.sl,svc:R.sv,status:'تم الاستلام',price:0,parts:0,imgs:R.im.slice(),d0:new Date().toISOString()};
 S.books.unshift(b);R.im=[];persist();note('تم استلام حجز الصيانة','حجزك '+b.no+' يوم '+t+' الساعة '+b.slot);
 window.open(wa(`حجز صيانة ${b.no}\nالاسم: ${b.name}\nالهاتف: ${b.phone}\nالجهاز: ${b.device}\nالعطل: ${b.issue} ${b.desc}\nالموعد: ${t} ${b.slot}\nالخدمة: ${b.svc}`),'_blank');toast('تم الحجز');go('bk/'+b.id)};
V.bk=id=>{const b=S.books.find(x=>x.id==id);if(!b)return V.me();const i=BS.indexOf(b.status);
 return `<div class="row"><a class="mut" onclick="go('me')">← رجوع</a><span class="tag">${esc(b.status)}</span></div><p class="mut">رقم الحجز</p><h2 style="margin:0">${esc(b.no)}</h2><br>
<div class="card stp">${BS.slice(0,6).map((s,k)=>`<div class="${k<=i?'dn':''}"><span>${k<i?'✓':k+1}</span><small>${s}</small></div>`).join('')}</div>
<div class="card"><h3>بيانات الجهاز</h3><p>${esc(b.device)}<br>العطل: ${esc(b.issue)} ${esc(b.desc)}<br>الموعد: ${esc(b.date)} ${esc(b.slot)} · ${esc(b.svc)}</p>${(b.imgs||[]).map(x=>`<img src="${x}" width="64">`).join(' ')}</div>
<div class="card"><h3>التكلفة النهائية</h3><b>${+b.price?$m(b.price):'تُحدَّد بعد الفحص'}</b></div>${i<1?`<button class="r w" onclick="cancelB(${b.id})">إلغاء الحجز ✕</button>`:''}`};
window.cancelB=id=>{if(confirm('إلغاء الحجز؟')){S.books.find(x=>x.id==id).status='ملغي';persist();render()}};
V.me=()=>{const mo=S.orders.filter(o=>o.uid==S.me.id),mb=S.books.filter(b=>b.uid==S.me.id);
 return `<h2>حسابي</h2><div class="card"><b>${esc(S.me.name)}</b><br><span class="mut">${esc(S.me.phone)} · ${esc(S.me.email||'')}</span><br><br><button class="l btn" onclick="S.me=null;persist();go('home')">تسجيل خروج</button></div>
<div class="card"><h3>تواصل معنا</h3><br>${contact()}</div><div id="inst"></div>
<h2>طلباتي</h2>${mo.map(o=>`<div class="card row"><span>#${o.no} · ${$m(o.total)}</span><span class="tag">${esc(o.status)}</span></div>`).join('')||'<p class="mut">لا توجد طلبات</p>'}
<h2>حجوزاتي</h2>${mb.map(b=>`<div class="card row" onclick="go('bk/${b.id}')" style="cursor:pointer"><span>${esc(b.no)} · ${esc(b.date)} ${esc(b.slot)}</span><span class="tag">${esc(b.status)}</span></div>`).join('')||'<p class="mut">لا توجد حجوزات</p>'}<p class="mut"><a onclick="go('privacy')">سياسة الخصوصية</a></p>`};
V.notes=()=>`<h2>الإشعارات</h2>${S.notes.map(n=>`<div class="card"><b>${esc(n.t)}</b><p>${esc(n.b)}</p><span class="mut">${esc(n.d)}</span></div>`).join('')||'<p class="mut">لا توجد إشعارات</p>'}`;
at=function(){const t=[['dash','الرئيسية'],['prods','المنتجات'],['orders','الطلبات'],['books','الصيانة'],['users','العملاء'],['acct','الحسابات'],['set','الإعدادات']],c=H.split('/')[1]||'dash';return `<div class="chips">${t.map(x=>`<button class="${c==x[0]?'on':''}" onclick="go('admin/${x[0]}')">${x[1]}</button>`).join('')}</div>`};
A.users=()=>`${at()}<h2>العملاء (${S.users.length})</h2>${S.users.map(u=>{const os=S.orders.filter(o=>o.uid==u.id&&!['ملغي','مرتجع'].includes(o.status));return `<div class="card"><div class="row"><b>${esc(u.name)}</b>${u.blocked?'<span class="low">موقوف</span>':''}</div><p class="mut">${esc(u.phone)} · ${esc(u.email||'')} · انضم ${new Date(u.joined).toLocaleDateString('ar-EG')}<br>${os.length} طلب · ${$m(os.reduce((a,o)=>a+o.total,0))} · ${S.books.filter(b=>b.uid==u.id).length} حجز صيانة</p><div class="row"><a class="btn g" target="_blank" rel="noopener" href="https://wa.me/2${esc(u.phone)}">واتساب</a><button class="${u.blocked?'g':'r'} btn" onclick="blk(${u.id})">${u.blocked?'تفعيل':'حظر'}</button></div></div>`}).join('')||'<p class="mut">لا يوجد عملاء بعد</p>'}`;
window.blk=id=>{const u=S.users.find(x=>x.id==id);u.blocked=u.blocked?0:1;if(u.blocked&&S.me&&S.me.id==id)S.me=null;persist();render()};
A.acct=()=>{const ok=S.orders.filter(o=>!['ملغي','مرتجع'].includes(o.status)),it=ok.flatMap(o=>o.items),rev=it.reduce((a,i)=>a+i.sale*i.q,0),cogs=it.reduce((a,i)=>a+i.cost*i.q,0),rep=S.books.filter(b=>b.status=='تم التسليم'),rr=rep.reduce((a,b)=>a+ +b.price,0),rp=rep.reduce((a,b)=>a+ +b.parts,0),ex=S.exp.filter(e=>e.type=='مصروف').reduce((a,e)=>a+e.amt,0),pu=S.exp.filter(e=>e.type=='مشتريات').reduce((a,e)=>a+e.amt,0),net=rev-cogs+rr-rp-ex;
 const s=(l,v)=>`<div class="stat"><b>${$m(v)}</b>${l}</div>`;
 return `${at()}<div class="stats">${s('مبيعات المنتجات',rev)}${s('تكلفة البضاعة المباعة',cogs)}${s('ربح المنتجات',rev-cogs)}${s('إيراد الصيانة',rr)}${s('تكلفة قطع الغيار',rp)}${s('المصروفات',ex)}${s('مشتريات من الموردين',pu)}${s('صافي الربح',net)}</div>
<h2>تسجيل مصروف / مشتريات</h2><div class="card"><select id="ek"><option>مصروف</option><option>مشتريات</option></select><input id="et" placeholder="البيان (إيجار، شحن، فاتورة مورد...)"><input id="ea" type="number" placeholder="المبلغ"><button class="w" onclick="addE()">إضافة</button></div>
${S.exp.map(e=>`<div class="card row"><span>${esc(e.type)} · ${esc(e.title)}<br><span class="mut">${esc(e.date)}</span></span><span><b>${$m(e.amt)}</b> <button class="r btn" onclick="delE(${e.id})">✕</button></span></div>`).join('')}<p class="mut">صافي الربح = ربح المنتجات + ربح الصيانة − المصروفات. المشتريات للمعلومية لأن تكلفة البضاعة محسوبة عند البيع.</p>`};
window.addE=()=>{const t=$('#et').value.trim(),a=+$('#ea').value;if(!t||!(a>0))return toast('اكتب البيان والمبلغ');S.exp.unshift({id:uid(),type:$('#ek').value,title:t,amt:a,date:today()});persist();render()};
window.delE=id=>{S.exp=S.exp.filter(e=>e.id!=id);persist();render()};
nav=function(){const h=H.split('/')[0],n=S.cart.reduce((a,i)=>a+i.q,0),un=S.notes.filter(x=>!x.r).length;document.body.className=h=='admin'?'adm':'';
 const f=$('#fab');if(f)f.href=wa('مرحبا');
 if(h=='admin'){$('#nav').innerHTML='';$('#top').innerHTML=`<span>لوحة المالك</span><a onclick="go('home')" style="color:#fff">المتجر</a>`;return}
 $('#top').innerHTML=`<span>${esc(S.st.name)}</span><span>${window.ADMIN_MODE&&S.admin?`<button onclick="go('admin')" style="min-height:34px;padding:4px 10px;background:#0F172A">🔑 المالك</button> `:''}${window.DP?`<button onclick="inst()" style="background:#fff;color:#1D4ED8;min-height:34px;padding:4px 12px">تثبيت</button>`:''}</span>`;
 $('#nav').innerHTML=`<div class="brand">${S.site.logo?`<img src="${S.site.logo}" width="40" style="border-radius:10px">`:''}<b>${esc(S.st.name)}</b><br><small class="mut">صيانة سماعات وإكسسوارات الهواتف</small></div>`+[['home',I.home,NL('home','الرئيسية')],['products',I.bag,NL('products','المنتجات')],['cart',I.cart,NL('cart','السلة'),n],['repair',I.wr,NL('repair','الصيانة')],['me',I.user,NL('me','حسابي')],['reviews',I.star,NL('reviews','التقييمات')],['notes',I.bell,NL('notes','الإشعارات'),un]].map(x=>`<a onclick="go('${x[0]}')" class="${h==x[0]?'on':''}"><b>${x[1]}</b>${x[2]}${x[3]?`<i>${x[3]}</i>`:''}</a>`).join('')+((window.ADMIN_MODE&&S.admin)?`<a class="adm2" onclick="go('admin')"><b>▦</b>لوحة التحكم</a>`:'')};
render=function(){const p=H.split('/');let html;
 if(p[0]=='admin')html=!S.admin?A.login():(A[p[1]=='edit'?'edit':p[1]||'dash']||A.dash)(p[2]);
 else if(p[0]=='me'&&!(S.me&&S.me.verified)){LG.back='me';html=V.login()}else html=(V[p[0]]||V.home)(p[1]);
 $('#app').innerHTML=html;if(p[0]=='notes'){S.notes.forEach(n=>n.r=1);persist()}nav();
 const e=$('#inst');if(e&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){const ios=/iphone|ipad/i.test(navigator.userAgent);e.innerHTML=`<div class="card"><h3>📲 تثبيت التطبيق على موبايلك</h3>${window.DP?'<br><button class="g w" onclick="inst()">تثبيت الآن</button>':`<p>${ios?'اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».':'من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».'}</p>`}</div>`}scrollTo(0,0)};
document.body.insertAdjacentHTML('beforeend','<a class="fab" id="fab" target="_blank" rel="noopener">💬</a>');

// ======= v3: email login, owner Gmail, visual editor, prices, reviews =======
S.revs.forEach(r=>{if(!r.id)r.id=uid()});
const T=(k,d)=>`<span data-k="${k}" ${S.ed?'contenteditable="true" class="ed"':''}>${esc(S.site[k]||d)}</span>`;
window.pickImg=cb=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>i.files[0]&&shrink(i.files[0],cb);i.click()};
window.sk=(k,v)=>{S.site[k]=v;persist();applySite()};
window.applySite=()=>{const r=document.documentElement.style,s=S.site;[['--c1',s.c1],['--c2',s.c2],['--p',s.p],['--bg',s.bg]].forEach(x=>x[1]?r.setProperty(x[0],x[1]):r.removeProperty(x[0]))};
document.addEventListener('focusout',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&S.ed){S.site[k]=e.target.textContent.trim();persist()}});
window.editCat=id=>{const c=S.cats.find(x=>x.id==id),e=prompt('إيموجي الأيقونة الجديدة (اتركه فارغاً لرفع صورة)',c.icon);if(e===null)return;if(e){c.icon=e;c.img='';persist();render()}else pickImg(d=>{c.img=d;persist();render()})};
const svcCard=()=>S.svc.length?`<div class="card"><h3>💰 أسعار الصيانة (تبدأ من)</h3>${S.svc.map(s=>`<div class="row"><span>${esc(s.name)}</span><b>${$m(s.price)}</b></div>`).join('')}</div>`:'';
V.home=()=>{const best=[...S.prods].filter(p=>p.on).sort((a,b)=>b.sold-a.sold).slice(0,4),deals=S.prods.filter(p=>p.on&&p.disc>0).slice(0,3),vr=S.revs.filter(r=>!r.hide).slice(0,3),hs=S.site.himg?`background:linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url('${S.site.himg}') center/cover`:'';
 return `<div class="hero2" style="${hs}"><span class="tag2">${T('tag','صيانة سماعات وإكسسوارات الهواتف')}</span><h1>${T('h1','كل ما يحتاجه هاتفك في مكان واحد')}</h1><p>${T('hp','سماعات، شواحن، جرابات وحمايات شاشة، مع خدمة صيانة على يد فنيين متخصصين.')}</p><br><div class="row" style="justify-content:flex-start"><button class="wb" onclick="go('products')">تسوّق الآن ←</button><button class="dk" onclick="go('repair')">احجز صيانة 🔧</button></div></div>
<h2>تواصل مع ${esc(S.st.name)}</h2><p class="mut">${esc(S.st.hours)}</p>${contact()}
<h2>تسوّق بالتصنيف</h2><div class="chips cats">${S.cats.map(c=>`<a onclick="${S.ed?`editCat(${c.id})`:`S.cat=${c.id};go('products')`}">${ctile(c)}${esc(c.name)}</a>`).join('')}</div>
${deals.length?`<h2>عروض اليوم</h2><div class="grid">${deals.map(card).join('')}</div>`:''}<h2>الأكثر مبيعاً</h2><div class="grid">${best.map(card).join('')}</div>
<div class="banner"><h2>${T('bt','هاتفك تعبان؟ احجزه ونصلحه في نفس اليوم')}</h2><p>${T('bp','شاشة، بطارية، شحن، برمجة، وتابع حالة الجهاز خطوة بخطوة.')}</p><br><button class="wb" onclick="go('repair')">احجز موعد صيانة ←</button></div>
${svcCard()}<div class="row"><h2>⭐ آراء العملاء</h2><a class="mut" onclick="go('reviews')">عرض الكل ←</a></div>${vr.map(r=>`<div class="card"><b>${esc(r.n)}</b> <span class="star">${stars(r.s)}</span><p>${esc(r.t)}</p></div>`).join('')||'<p class="mut">كن أول من يقيّمنا</p>'}`};
const _rp=V.repair;V.repair=()=>_rp().replace('واحنا نتولى الباقي</p>','واحنا نتولى الباقي</p>'+svcCard());
let RS=5;window.rs5=n=>{RS=n;[...document.querySelectorAll('.stp5 button')].forEach((b,i)=>b.classList.toggle('on',i<n))};
V.reviews=()=>{const v=S.revs.filter(r=>!r.hide),a=v.length?v.reduce((x,r)=>x+r.s,0)/v.length:0;
 return `<h2>⭐ تقييمات العملاء</h2><div class="card"><div class="row"><div><b style="font-size:2rem">${a.toFixed(1)}</b> <span class="star">${stars(a)}</span><br><span class="mut">${v.length} تقييم</span></div><div style="flex:1;min-width:150px">${[5,4,3,2,1].map(n=>{const c=v.filter(r=>r.s==n).length;return `<div class="row" style="flex-wrap:nowrap"><small>${n}★</small><div class="bar"><i style="width:${v.length?c/v.length*100:0}%"></i></div><small>${c}</small></div>`}).join('')}</div></div></div>
<div class="card"><h3>أضف تقييمك</h3>${S.me?`<p>باسم <b>${esc(S.me.name)}</b></p>`:'<div class="warn">سجّل دخولك لإضافة تقييم</div>'}<div class="stp5 chips">${[1,2,3,4,5].map(n=>`<button class="cp ${n<=RS?'on':''}" onclick="rs5(${n})">${n}★</button>`).join('')}</div><textarea id="rt" placeholder="رأيك في الخدمة أو المنتجات"></textarea><button class="w" onclick="addRev()">إرسال</button></div>
${v.map(r=>`<div class="card"><div class="row"><b>${esc(r.n)}</b><span class="star">${stars(r.s)}</span></div><p>${esc(r.t)}</p>${r.reply?`<div class="warn">رد المتجر: ${esc(r.reply)}</div>`:''}<span class="mut">${esc(r.d||'')}</span></div>`).join('')||'<p class="mut">لا توجد تقييمات بعد</p>'}`};
window.addRev=()=>{if(need('reviews'))return;const t=($('#rt').value||'').trim();if(!t)return toast('اكتب رأيك');S.revs.unshift({id:uid(),uid:S.me.id,n:S.me.name,s:RS,t,d:new Date().toLocaleDateString('ar-EG'),hide:0,reply:''});persist();toast('شكراً لتقييمك');render()};
V.login=()=>LG.step==0?`<h2>تسجيل الدخول</h2><div class="card"><label>الاسم الحقيقي بالكامل *</label><input id="ln" value="${esc(LG.name)}" autocomplete="name"><label>البريد الإلكتروني *</label><input id="le" type="email" value="${esc(LG.email||'')}" autocomplete="email"><label>رقم الهاتف (واتساب) *</label><input id="lp" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx" value="${esc(LG.phone)}"><button class="w" onclick="sendCode()">إرسال كود التحقق على واتساب</button><p class="mut">كل طلباتك وحجوزاتك تُربط بحسابك تلقائياً.</p></div>`
:`<h2>أدخل الكود</h2><div class="card"><div class="warn">نسخة تجريبية: الزر يفتح واتساب برسالة فيها الكود. الإرسال التلقائي من المتجر يحتاج ربط خادم (WhatsApp Business API).</div><a class="btn g w" target="_blank" rel="noopener" href="https://wa.me/2${LG.phone}?text=${encodeURIComponent('كود التحقق لـ '+S.st.name+': '+LG.code)}">فتح واتساب واستلام الكود</a><br><br><label>الكود (4 أرقام، يتغيّر مع كل إرسال، صالح 5 دقائق)</label><input id="lc" inputmode="numeric" maxlength="4"><button class="g w" onclick="checkCode()">تأكيد</button><br><br><div class="row"><button class="l btn" onclick="resendCode()">إرسال كود جديد</button><button class="l btn" onclick="LG.step=0;render()">تعديل البيانات</button></div></div>`;
const newCode=()=>String(1000+Math.floor(Math.random()*9000));
window.sendCode=()=>{const n=$('#ln').value.trim().replace(/\s+/g,' '),e=$('#le').value.trim().toLowerCase(),p=$('#lp').value.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632);
 if(n.split(' ').length<2||n.length<6)return toast('اكتب الاسم الحقيقي (اسمين على الأقل)');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return toast('البريد الإلكتروني غير صحيح');
 if(!/^01[0125]\d{8}$/.test(p))return toast('رقم الهاتف غير صحيح');
 const u=S.users.find(x=>x.phone==p);if(u&&u.blocked)return toast('هذا الحساب موقوف');
 LG={...LG,step:1,name:n,email:e,phone:p,code:newCode(),exp:Date.now()+300000,last:Date.now(),at:0};render()};
window.resendCode=()=>{if(Date.now()-LG.last<30000)return toast('انتظر 30 ثانية قبل إعادة الإرسال');LG={...LG,code:newCode(),exp:Date.now()+300000,last:Date.now(),at:0};render();toast('تم توليد كود جديد')};
window.checkCode=()=>{if(Date.now()>LG.exp)return toast('انتهت صلاحية الكود');if(++LG.at>3){LG.step=0;render();return toast('محاولات كثيرة، ابدأ من جديد')}if($('#lc').value.trim()!=LG.code)return toast('الكود غير صحيح');
 let u=S.users.find(x=>x.phone==LG.phone);if(!u){u={id:uid(),phone:LG.phone,joined:new Date().toISOString(),blocked:0};S.users.push(u)}u.name=LG.name;u.email=LG.email;S.me={id:u.id,name:u.name,phone:u.phone,email:u.email};persist();toast('أهلاً '+u.name);const b=LG.back;if(S.st.owner&&u.email==S.st.owner){LG.step=2;return render()}LG.step=0;go(b)};
A.login=()=>`<h2>دخول المالك</h2><div class="card"><div class="warn">تجريبي: الدخول الحقيقي بحساب Google يتفعّل عند ربط Firebase. حالياً: بريد Gmail الرئيسي + الرمز السري (الافتراضي 1234).</div><label>بريد Gmail</label><input id="ge" type="email" value="${esc(S.st.owner||'')}"><label>الرمز السري</label><input id="pin" type="password" inputmode="numeric"><button class="w" onclick="ownerIn()">دخول</button>${S.st.owner?'':'<p class="mut">أول دخول: يُسجَّل هذا البريد كمالك وحيد للمتجر.</p>'}</div>`;
window.ownerIn=()=>{const e=$('#ge').value.trim().toLowerCase();if(!/^[^@\s]+@gmail\.com$/.test(e))return toast('أدخل بريد Gmail صحيح');if($('#pin').value!=S.st.pin)return toast('الرمز السري خطأ');if(!S.st.owner){S.st.owner=e;persist()}else if(S.st.owner!=e)return toast('هذا البريد ليس بريد المالك');S.admin=true;save('adm',1);go('admin')};
at=function(){const t=[['dash','الرئيسية'],['prods','المنتجات'],['prices','الأسعار'],['orders','الطلبات'],['books','الصيانة'],['users','العملاء'],['rev','التقييمات'],['acct','الحسابات'],['set','الإعدادات']],c=H.split('/')[1]||'dash';return `<div class="chips">${t.map(x=>`<button class="${c==x[0]?'on':''}" onclick="go('admin/${x[0]}')">${x[1]}</button>`).join('')}</div>`};
A.prices=()=>`${at()}<h2>أسعار المنتجات (تُحفظ فوراً)</h2>${S.prods.map(p=>`<div class="card"><b>${esc(p.name)}</b><div class="grid2"><div><label>سعر البيع</label><input type="number" value="${p.price}" onchange="setP(${p.id},'price',this.value)"></div><div><label>سعر الخصم (0 = بدون)</label><input type="number" value="${p.disc}" onchange="setP(${p.id},'disc',this.value)"></div></div></div>`).join('')}
<h2>أسعار الصيانة (تظهر للعملاء)</h2>${S.svc.map(s=>`<div class="card row" style="flex-wrap:nowrap"><input style="flex:2" value="${esc(s.name)}" onchange="setS(${s.id},'name',this.value)"><input style="flex:1" type="number" value="${s.price}" onchange="setS(${s.id},'price',this.value)"><button class="r btn" onclick="delS(${s.id})">✕</button></div>`).join('')}<button class="g w" onclick="S.svc.push({id:uid(),name:'خدمة جديدة',price:0});persist();render()">+ إضافة خدمة</button>`;
window.setP=(id,k,v)=>{prod(id)[k]=+v;persist();toast('تم التحديث ✓')};
window.setS=(id,k,v)=>{const s=S.svc.find(x=>x.id==id);s[k]=k=='price'?+v:v;persist();toast('تم التحديث ✓')};
window.delS=id=>{S.svc=S.svc.filter(x=>x.id!=id);persist();render()};
A.rev=()=>`${at()}<h2>التقييمات (${S.revs.length})</h2>${S.revs.map(r=>`<div class="card"><div class="row"><b>${esc(r.n)}</b><span class="star">${stars(r.s)}</span></div><p>${esc(r.t)}</p><input placeholder="رد المتجر" value="${esc(r.reply||'')}" onchange="rv('${r.id}','reply',this.value)"><div class="row"><button class="l btn" onclick="rv('${r.id}','hide',${r.hide?0:1})">${r.hide?'إظهار':'إخفاء'}</button><button class="r btn" onclick="rv('${r.id}','del')">حذف</button></div></div>`).join('')||'<p class="mut">لا توجد تقييمات</p>'}`;
window.rv=(id,k,v)=>{const i=S.revs.findIndex(r=>r.id==id);if(i<0)return;if(k=='del'){if(!confirm('حذف التقييم؟'))return;S.revs.splice(i,1)}else S.revs[i][k]=v;persist();render()};
const tb=()=>`<b>✏️ وضع التعديل المرئي:</b> اضغط على أي نص أو أيقونة تصنيف لتعديلها
<label>الغلاف <input type="color" value="${S.site.c1||'#0b1b4d'}" oninput="sk('c1',this.value)"><input type="color" value="${S.site.c2||'#1D4ED8'}" oninput="sk('c2',this.value)"></label>
<button class="l btn" onclick="pickImg(d=>{sk('himg',d);render()},1000)">صورة الغلاف</button><button class="l btn" onclick="sk('himg','');render()">حذف الصورة</button>
<label>لون التطبيق <input type="color" value="${S.site.p||'#1D4ED8'}" oninput="sk('p',this.value)"></label><label>الخلفية <input type="color" value="${S.site.bg||'#FFFFFF'}" oninput="sk('bg',this.value)"></label>
<button class="l btn" onclick="pickImg(d=>{sk('logo',d);render()})">الشعار</button><button class="l btn" onclick="S.site={};persist();render()">استعادة الأصل</button><button class="g btn" onclick="S.ed=0;render()">تم ✓</button>`;
const _r=render;render=function(){_r();updUI()};
window.updUI=()=>{let f=$('#edfab');if(!f){document.body.insertAdjacentHTML('beforeend','<button id="edfab" onclick="S.ed=1;render()">✏️ تعديل الموقع</button><div id="edtb"></div>');f=$('#edfab')}
 const on=window.ADMIN_MODE&&S.admin&&H.split('/')[0]!='admin',t=$('#edtb');f.style.display=on&&!S.ed?'':'none';t.style.display=on&&S.ed?'flex':'none';document.body.classList.toggle('edm',!!(on&&S.ed));if(on&&S.ed)t.innerHTML=tb();applySite()};

// ======= v4: gallery images, no emoji, Whacka-like catalog =======
const ic=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I={home:ic('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),bag:ic('<path d="M6 2L3 7v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V7l-3-5z"/><path d="M3 7h18M16 11a4 4 0 0 1-8 0"/>'),cart:ic('<circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 3h3l3 12h11l2-8H6"/>'),wr:ic('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),user:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),star:ic('<path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/>'),bell:ic('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>')};
const PH='<svg viewBox="0 0 24 24" width="44%" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>';
if(load('ver',0)<4){S.cats=['سماعات','جرابات وحافظات','شواحن وكابلات','باور بانك','حماية شاشة','حوامل'].map((n,i)=>({id:i+1,name:n,icon:'',img:''}));
 S.prods=[['كابل USB-C مضفر 1 متر',3,'Anker',129,0,4.6],['حامل هاتف للسيارة مغناطيسي',6,'Baseus',249,0,4.5],['جراب سيليكون شفاف',2,'Generic',149,0,4.5],['شاحن سريع 20 واط',3,'Anker',299,0,4.8],['حافظة بطاقات للجوال',2,'Generic',199,0,4.3],['جراب ماغسيف شفاف',2,'Baseus',349,299,4.7],['سماعة رياضية رقبة',1,'Baseus',499,0,4.4],['سماعة رأس جيمنج RGB',1,'RedDragon',1299,1099,4.6],['سماعات بلوتوث لاسلكية Pro',1,'SoundCore',899,749,4.8],['حماية شاشة زجاج 9H',5,'Generic',99,79,4.5],['باور بانك 5000 مغناطيسي',4,'Baseus',449,0,4.4],['باور بانك 20000 ملي أمبير',4,'Anker',799,699,4.7],['شاحن لاسلكي 15 واط',3,'Baseus',599,499,4.3],['ستاند مكتب قابل للطي',6,'Generic',179,0,4.2]].map((a,i)=>({id:i+1,name:a[0],cat:a[1],brand:a[2],cost:Math.round(a[3]*.6),price:a[3],disc:a[4],stock:15,min:3,desc:'',img:'',imgs:[],on:1,sold:14-i,rate:a[5]}));
 save('ver',4);persist()}
const imgsOf=p=>p.imgs&&p.imgs.length?p.imgs:(p.img?[p.img]:[]);
const pimg=p=>{const a=imgsOf(p);return a.length?`<img src="${a[0]}" alt="${esc(p.name)}" loading="lazy">`:PH};
const ctile=(c,s=76)=>c.img?`<img src="${c.img}" width="${s}" height="${s}" style="border-radius:${s/4}px;object-fit:cover">`:`<span style="width:${s}px;height:${s}px;border-radius:${s/4}px;background:${gr(c.id)}">${PH}</span>`;
window.pickImg=(cb,w)=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>i.files[0]&&shrink(i.files[0],cb,w);i.click()};
window.editCat=id=>pickImg(d=>{const c=S.cats.find(x=>x.id==id);c.img=d;persist();render();toast('تم تغيير الأيقونة')},200);
let CI='';window.catIcon=el=>{if(el.files[0])shrink(el.files[0],d=>{CI=d;$('#cpv').innerHTML=`<img src="${d}" width="48" style="border-radius:12px">`},200)};
window.addC=()=>{const n=$('#cn').value.trim();if(!n)return toast('اكتب اسم التصنيف');S.cats.push({id:uid(),name:n,icon:'',img:CI});CI='';persist();render()};
card=function(p){const pc=p.disc>0?Math.round((p.price-p.disc)/p.price*100):0;return `<div class="pc" data-ek="p${p.id}"><div class="im" style="background:${gr(p.cat)}" onclick="GI=0;go('p/${p.id}')">${pimg(p)}${pc?`<span class="bdg">خصم ${pc}%</span>`:''}</div><div class="bd"><h3 onclick="GI=0;go('p/${p.id}')">${esc(p.name)}</h3><span class="mut">${esc(p.brand)}${p.rate?` · ${p.rate} <span class="star">★</span>`:''}</span><div class="row"><div class="pr">${$m(eff(p))}${p.disc>0?`<br><span class="old">${$m(p.price)}</span>`:''}</div>${p.stock>0?`<button class="plus" onclick="add(${p.id})">+</button>`:'<span class="low">نفد</span>'}</div></div></div>`};
let GI=0;window.gi=i=>{GI=i;render()};
V.p=id=>{const p=prod(id);if(!p)return V.products();const a=imgsOf(p);GI=Math.min(GI,Math.max(0,a.length-1));
 return `<a class="mut" onclick="go('products')">← رجوع للمنتجات</a><div class="pc" style="margin-top:8px"><div class="im" style="background:${gr(p.cat)}">${a.length?`<img src="${a[GI]}" alt="${esc(p.name)}">`:PH}</div></div>${a.length>1?`<div class="chips">${a.map((x,i)=>`<img class="tn ${i==GI?'on':''}" src="${x}" onclick="gi(${i})">`).join('')}</div>`:''}
<h2>${esc(p.name)}</h2><p class="mut">${esc(p.brand)} · ${esc(catName(p.cat))}${p.rate?` · ${p.rate} <span class="star">★</span>`:''}</p><div class="pr" style="font-size:1.3rem">${$m(eff(p))}${p.disc>0?`<span class="old">${$m(p.price)}</span>`:''}</div>${p.desc?`<p>${esc(p.desc)}</p>`:''}<p class="${p.stock>0?'mut':'low'}">${p.stock>0?'متوفر ('+p.stock+')':'نفد المخزون'}</p>${p.stock>0?`<button class="w g" onclick="add(${p.id})">أضف للسلة</button>`:''}`};
A.prods=()=>`${at()}<button class="w g" onclick="go('admin/edit/0')">+ إضافة منتج</button><br><br>${S.prods.map(p=>`<div class="card row" style="flex-wrap:nowrap"><div class="th2" style="background:${gr(p.cat)}">${pimg(p)}</div><span style="flex:1">${esc(p.name)}<br><span class="mut">${$m(eff(p))} · مخزون ${p.stock}${p.on?'':' · مخفي'}</span></span><button class="l btn" onclick="go('admin/edit/${p.id}')">تعديل</button></div>`).join('')}`;
let PI=[];const pvHtml=()=>PI.map((x,i)=>`<div class="th"><img src="${x}"><button class="r" onclick="PI.splice(${i},1);$('#pv').innerHTML=pvHtml()">×</button>${i==0?'<small>الغلاف</small>':`<button class="l mk" onclick="PI.unshift(PI.splice(${i},1)[0]);$('#pv').innerHTML=pvHtml()">غلاف</button>`}</div>`).join('')||'<p class="mut">لا توجد صور بعد</p>';
window.addImgs=el=>{const f=[...el.files].slice(0,5-PI.length);if(!f.length)return toast('الحد الأقصى 5 صور');f.forEach(x=>shrink(x,d=>{PI.push(d);$('#pv').innerHTML=pvHtml();toast('تمت إضافة الصورة')}));el.value=''};
A.edit=id=>{const p=prod(id)||{name:'',cat:S.cats[0]&&S.cats[0].id,brand:'',cost:0,price:0,disc:0,stock:0,min:3,desc:'',rate:0,on:1};PI=imgsOf(p).slice();
 const f=(i,l,v,t='text')=>`<label>${l}</label><input id="${i}" type="${t}" value="${esc(v)}">`;
 return `<h2>${+id?'تعديل':'إضافة'} منتج</h2><div class="card"><label>صور المنتج (حتى 5، الأولى هي الغلاف)</label><label class="upl"><input type="file" accept="image/*" multiple hidden onchange="addImgs(this)">+ إضافة صور من الاستوديو</label><div id="pv">${pvHtml()}</div>
${f('pn','الاسم',p.name)}<label>الوصف</label><textarea id="pd">${esc(p.desc)}</textarea><label>التصنيف</label><select id="pc">${S.cats.map(c=>`<option value="${c.id}" ${c.id==p.cat?'selected':''}>${esc(c.name)}</option>`).join('')}</select>${f('pb','الماركة',p.brand)}${f('pr','التقييم (من 5)',p.rate||0,'number')}
${f('pco','سعر الشراء',p.cost,'number')}${f('pp','سعر البيع',p.price,'number')}${f('pdi','سعر الخصم (0 = بدون)',p.disc,'number')}${f('ps','الكمية',p.stock,'number')}${f('pm','حد التنبيه',p.min,'number')}
<label><input type="checkbox" id="pa" ${p.on?'checked':''} style="width:auto;min-height:0"> ظاهر للعملاء</label><br><div class="row"><button class="g" onclick="saveP(${+id})">حفظ</button>${+id?`<button class="r" onclick="delP(${+id})">حذف</button>`:''}<button class="l btn" onclick="go('admin/prods')">رجوع</button></div></div>`};
window.saveP=id=>{const g=i=>$('#'+i).value,n=g('pn').trim();if(!n)return toast('الاسم مطلوب');
 const d={name:n,desc:g('pd'),cat:+g('pc'),brand:g('pb'),rate:+g('pr')||0,cost:+g('pco'),price:+g('pp'),disc:+g('pdi'),stock:+g('ps'),min:+g('pm'),on:$('#pa').checked?1:0,imgs:PI.slice(),img:PI[0]||''},p=id&&prod(id);
 if(p)Object.assign(p,d);else S.prods.unshift({id:uid(),sold:0,...d});persist();toast('تم الحفظ');go('admin/prods')};

// ======= v5: owner inside the app (like reference), account menu, dashboard, categories, settings =======
S.st={desc:'متجر اكسسوارات وصيانة هواتف',waMsg:'مرحباً، أريد الاستفسار',delivery:'التوصيل لكل المحافظات',returns:'يمكن الاسترجاع خلال 14 يوماً بشرط سلامة المنتج',freeShip:0,rev:'1',...S.st};S.admin=load('adm',0);
const NL=(k,d)=>(S.site.nl||{})[k]||d;
const _vl=V.login;V.login=()=>LG.step==2?`<h2>تأكيد المالك</h2><div class="card"><p>أهلاً بالمالك، أدخل الرمز السري لفتح لوحة التحكم.</p><input id="op2" type="password" inputmode="numeric" placeholder="الرمز السري"><button class="w" onclick="ownerPin()">دخول</button><br><br><button class="l btn w" onclick="LG.step=0;go('me')">متابعة كعميل</button></div>`:_vl()+(!S.st.owner&&LG.step==0?'<p class="mut"><a onclick="go(\'admin\')">أنا مالك المتجر: إعداد أول مرة</a></p>':'');
window.ownerPin=()=>{if($('#op2').value!=S.st.pin)return toast('الرمز السري خطأ');S.admin=true;save('adm',1);LG.step=0;toast('أهلاً بالمالك');go('me')};
V.me=()=>{const row=(r,t,s,x='')=>`<a class="card mrow ${x}" onclick="go('${r}')"><b>${t}</b><span class="mut">${s}</span></a>`;
 return `<h2>حسابي</h2><div class="card row"><div><b>${esc(S.me.name)}</b>${S.admin?' <span class="tag">المالك</span>':''}<br><span class="mut">${esc(S.me.email||'')} · ${esc(S.me.phone)}</span></div><button class="l btn" onclick="S.me=null;S.admin=false;save('adm',0);persist();go('home')">خروج</button></div>
${row('orders','طلباتي','تتبع طلباتك وحالتها')}${row('books','حجوزات الصيانة','متابعة أجهزتك')}${row('reviews','تقييمات العملاء','شاركنا رأيك')}${row('notes','الإشعارات','آخر التحديثات')}${window.ADMIN_MODE&&S.admin?row('admin','لوحة التحكم','إدارة المتجر والحسابات','owner'):''}${row('about','بيانات المركز والتواصل','العنوان والمواعيد')}
<div class="card"><h3>تواصل معنا</h3><br>${contact()}</div><div id="inst"></div><div class="card"><h3>سياسات المتجر</h3><details><summary>الاسترجاع والاستبدال</summary><p>${esc(S.st.returns)}</p></details><details><summary>سياسة الخصوصية</summary><p>نستخدم بياناتك لتنفيذ طلباتك وحجوزاتك فقط ولا نشاركها مع أي طرف.</p></details></div>`};
V.about=()=>`<h2>بيانات المركز والتواصل</h2><div class="card"><h3>${esc(S.st.name)}</h3><p>${esc(S.st.desc)}</p><p class="mut">الهاتف: ${esc(S.st.phone)}<br>ساعات العمل: ${esc(S.st.hours)}<br>${esc(S.st.delivery)} · الشحن ${$m(S.st.ship)}${+S.st.freeShip?` · شحن مجاني فوق ${$m(S.st.freeShip)}`:''}</p>${contact()}</div>`;
V.orders=()=>{if(!S.me){LG.back='orders';return V.login()}const mo=S.orders.filter(o=>o.uid==S.me.id);return `<h2>طلباتي</h2>${mo.map(o=>`<div class="card"><div class="row"><b>طلب #${o.no}</b><span class="tag">${esc(o.status)}</span></div><p class="mut">${o.items.map(i=>esc(i.name)+' ×'+i.q).join('، ')}<br>${new Date(o.date).toLocaleDateString('ar-EG')}</p><b>${$m(o.total)}</b></div>`).join('')||'<p class="mut">لا توجد طلبات بعد</p>'}`};
V.books=()=>{if(!S.me){LG.back='books';return V.login()}const mb=S.books.filter(b=>b.uid==S.me.id);return `<h2>حجوزات الصيانة</h2>${mb.map(b=>`<a class="card mrow" onclick="go('bk/${b.id}')"><span><b>${esc(b.no)}</b><br><span class="mut">${esc(b.device)} · ${esc(b.date)} ${esc(b.slot)}</span></span><span class="tag">${esc(b.status)}</span></a>`).join('')||'<p class="mut">لا توجد حجوزات</p>'}<button class="w" onclick="go('repair')">حجز جديد</button>`};
at=function(){const t=[['dash','لوحة التحكم'],['prods','المنتجات'],['cats','التصنيفات والأيقونات'],['prices','الأسعار'],['orders','الطلبات'],['books','الصيانة'],['users','العملاء'],['rev','التقييمات'],['acct','الحسابات'],['set','الإعدادات']],c=H.split('/')[1]||'dash';return `<div class="chips"><button class="l btn" onclick="go('home')">→ المتجر</button>${t.map(x=>`<button class="${c==x[0]?'on':''}" onclick="go('admin/${x[0]}')">${x[1]}</button>`).join('')}</div>`};
const _d=A.dash;A.dash=()=>{const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5).toISOString().slice(0,10);return{d:d.slice(5),v:S.orders.filter(o=>!['ملغي','مرتجع'].includes(o.status)&&o.date.slice(0,10)==d).reduce((a,o)=>a+o.total,0)}}),m=Math.max(...days.map(x=>x.v),1);
 return _d()+`<h2>مبيعات آخر 7 أيام</h2><div class="card chart">${days.map(x=>`<div><i style="height:${x.v/m*90}px"></i><small>${x.v}</small><small>${x.d}</small></div>`).join('')}</div>
<div class="card"><h3>إعلان لكل العملاء</h3><input id="nt" placeholder="العنوان"><textarea id="nb" placeholder="النص"></textarea><button class="w" onclick="note($('#nt').value,$('#nb').value);toast('تم إرسال الإعلان')">إرسال الإعلان</button></div>
<h2>آخر الطلبات</h2>${S.orders.slice(0,3).map(o=>`<div class="card row"><span>#${o.no} · ${esc(o.name)}</span><span><b>${$m(o.total)}</b> <span class="tag">${esc(o.status)}</span></span></div>`).join('')||'<p class="mut">لا توجد طلبات</p>'}
<h2>آخر الحجوزات</h2>${S.books.slice(0,3).map(b=>`<div class="card row"><span>${esc(b.no)} · ${esc(b.name)}</span><span class="tag">${esc(b.status)}</span></div>`).join('')||'<p class="mut">لا توجد حجوزات</p>'}`};
A.cats=()=>`${at()}<h2>التصنيفات والأيقونات</h2>${S.cats.map((c,i)=>`<div class="card row" style="flex-wrap:nowrap"><span class="ci" style="flex:1">${ctile(c,44)}<input value="${esc(c.name)}" onchange="S.cats[${i}].name=this.value;persist();toast('تم ✓')"></span><span><button class="l btn" onclick="mvC(${i},-1)">↑</button><button class="l btn" onclick="mvC(${i},1)">↓</button><button class="l btn" onclick="editCat(${c.id})">أيقونة</button><button class="r btn" onclick="delC(${c.id})">✕</button></span></div>`).join('')}
<div class="card"><h3>تصنيف جديد</h3><input id="cn" placeholder="الاسم"><label class="upl"><input type="file" accept="image/*" hidden onchange="catIcon(this)">+ أيقونة من الاستوديو</label><div id="cpv"></div><button class="g w" onclick="addC()">إضافة</button></div>
<div class="card"><h3>أسماء شريط التنقل</h3>${[['home','الرئيسية'],['products','المنتجات'],['cart','السلة'],['repair','الصيانة'],['me','حسابي'],['reviews','التقييمات'],['notes','الإشعارات']].map(x=>`<label>${x[1]}</label><input value="${esc(NL(x[0],x[1]))}" onchange="S.site.nl=S.site.nl||{};S.site.nl['${x[0]}']=this.value;persist();nav()">`).join('')}</div>`;
window.mvC=(i,d)=>{const j=i+d;if(j<0||j>=S.cats.length)return;[S.cats[i],S.cats[j]]=[S.cats[j],S.cats[i]];persist();render()};
let OF='الكل',BF='الكل',OQ='';const hit=x=>!OQ||String(x.no+x.name+x.phone).includes(OQ);
const chips=(cur,list,fn)=>`<input placeholder="ابحث بالرقم أو الاسم أو الهاتف" value="${esc(OQ)}" onchange="OQ=this.value;render()"><div class="chips">${['الكل',...list].map(s=>`<button class="${cur==s?'on':''}" onclick="${fn}('${s}')">${s}</button>`).join('')}</div>`;
const _ao=A.orders,_ab=A.books;
A.orders=()=>{const all=S.orders,a0=at();S.orders=all.filter(o=>(OF=='الكل'||o.status==OF)&&hit(o));const h=_ao();S.orders=all;return h.replace(a0,a0+chips(OF,OS,'sof'))};
A.books=()=>{const all=S.books,a0=at();S.books=all.filter(o=>(BF=='الكل'||o.status==BF)&&hit(o));const h=_ab();S.books=all;return h.replace(a0,a0+chips(BF,BS,'sbf'))};
window.sof=s=>{OF=s;render()};window.sbf=s=>{BF=s;render()};

// ======= v6: fixed owner account, password change, real phone verification (Firebase SMS) =======
const OWNER='abanobjo323@gmail.com';S.st.owner=OWNER;if(!S.st.pinSet){S.st.pin='3425';S.st.pinSet=1}persist();
let OT=0,OL=0;
window.ownerLogin=()=>{if(Date.now()<OL)return toast('محاولات كثيرة، انتظر دقيقة');const e=$('#oe').value.trim().toLowerCase();if(e!==OWNER||$('#op').value!==String(S.st.pin)){if(++OT>=5){OT=0;OL=Date.now()+60000}return toast('بيانات المالك غير صحيحة')}OT=0;S.admin=true;save('adm',1);go('admin')};
window.chgPw=()=>{const a=$('#pw0').value,b=$('#pw1').value,c=$('#pw2').value;if(a!==String(S.st.pin))return toast('كلمة المرور الحالية خطأ');if(b.length<4)return toast('الجديدة قصيرة (4 على الأقل)');if(b!==c)return toast('التأكيد غير مطابق');S.st.pin=b;S.st.pinSet=1;persist();toast('تم تغيير كلمة المرور ✓');render()};
const FBON=()=>false; // SMS عبر Firebase مدفوع (Blaze) فموقوف؛ التحقق المجاني بالواتساب والرابط الموقّع
const fbSend=()=>{try{if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);const a=firebase.auth();a.languageCode='ar';if(window.RV){try{RV.clear()}catch(e){}}$('#rcp').innerHTML='';window.RV=new firebase.auth.RecaptchaVerifier('rcp',{size:'invisible'});
 a.signInWithPhoneNumber('+2'+LG.phone,RV).then(r=>{LG.conf=r;LG.last=Date.now();render();toast('تم إرسال الكود برسالة SMS')}).catch(er=>{LG.step=0;render();toast('تعذر الإرسال: '+(er.code||er.message))})}catch(er){LG.step=0;render();toast('خطأ في إعداد Firebase')}};
const _sc=window.sendCode;window.sendCode=()=>{if(window.FB_CONFIG&&FB_CONFIG.apiKey&&!window.firebase)return toast('تعذر تحميل خدمة التحقق، تأكد من الإنترنت');_sc();if(LG.step==1&&FBON())fbSend()};
const _rc=window.resendCode;window.resendCode=()=>{if(!FBON())return _rc();if(Date.now()-LG.last<30000)return toast('انتظر 30 ثانية');fbSend()};
const _cc=window.checkCode;window.checkCode=()=>{if(!FBON())return _cc();const v=$('#lc').value.trim();if(!LG.conf)return toast('أعد إرسال الكود');LG.conf.confirm(v).then(()=>{LG.code=v;LG.exp=Date.now()+1e5;LG.at=0;_cc()}).catch(()=>toast('الكود غير صحيح أو منتهي'))};
const _v5=V.login;V.login=()=>{if(LG.step==1&&FBON())return `<h2>أدخل كود التحقق</h2><div class="card"><p>أرسلنا كود التحقق برسالة SMS إلى <b>${esc(LG.phone)}</b>. لن يكمل التسجيل إلا من يملك هذا الرقم.</p><label>الكود</label><input id="lc" inputmode="numeric" maxlength="6" autocomplete="one-time-code"><button class="g w" onclick="checkCode()">تأكيد</button><br><br><div class="row"><button class="l btn" onclick="resendCode()">إعادة الإرسال</button><button class="l btn" onclick="LG.step=0;render()">تعديل الرقم</button></div></div>`;
 return _v5()+(LG.step==0?`<div class="card"><h3>دخول المالك</h3><label>بريد Gmail</label><input id="oe" type="email" autocomplete="username"><label>كلمة المرور</label><input id="op" type="password" autocomplete="current-password"><button class="dk w" onclick="ownerLogin()">دخول المالك</button></div>`:'')};

// ======= v7: WhatsApp code sent from the store number via API (ELBOB_API in config.js) =======
const WAPI=()=>window.ELBOB_API||'';
const wPost=(p,b)=>fetch(WAPI()+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());
const wView=()=>`<h2>أدخل الكود</h2><div class="card"><p>أرسلنا كود التحقق إلى واتساب الرقم <b dir="ltr">${esc(LG.phone)}</b> من رقم المتجر. لن يكتمل التسجيل إلا بإدخاله.</p><label>الكود (4 أرقام)</label><input id="lc" inputmode="numeric" maxlength="4" autocomplete="one-time-code"><button class="g w" onclick="checkCode()">تأكيد</button><br><br><div class="row"><button class="l btn" onclick="resendCode()">إعادة الإرسال</button><button class="l btn" onclick="LG.wa=0;LG.step=0;render()">تعديل الرقم</button></div></div>`;
const _v7=V.login;V.login=()=>LG.step==1&&LG.wa?wView():_v7();
const _sc7=window.sendCode;window.sendCode=()=>{if(!WAPI())return _sc7();
 const n=$('#ln').value.trim().replace(/\s+/g,' '),e=$('#le').value.trim().toLowerCase(),p=$('#lp').value.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632);
 if(n.split(' ').length<2||n.length<6)return toast('اكتب الاسم الحقيقي (اسمين على الأقل)');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return toast('البريد الإلكتروني غير صحيح');if(!/^01[0125]\d{8}$/.test(p))return toast('رقم الهاتف غير صحيح');
 const u=S.users.find(x=>x.phone==p);if(u&&u.blocked)return toast('هذا الحساب موقوف');toast('جاري إرسال الكود...');
 wPost('/send',{phone:p}).then(r=>{if(!r.ok)return toast(r.error||'تعذر الإرسال');LG={...LG,step:1,name:n,email:e,phone:p,wa:1,at:0,last:Date.now()};render();toast('تم إرسال الكود على واتساب')}).catch(()=>toast('تعذر الاتصال بخادم التحقق'))};
const _rc7=window.resendCode;window.resendCode=()=>{if(!LG.wa)return _rc7();wPost('/send',{phone:LG.phone}).then(r=>toast(r.ok?'تم إرسال كود جديد':(r.error||'تعذر الإرسال'))).catch(()=>toast('تعذر الاتصال'))};
const _cc7=window.checkCode;window.checkCode=()=>{if(!LG.wa)return _cc7();const v=$('#lc').value.trim();
 wPost('/verify',{phone:LG.phone,code:v}).then(r=>{if(!r.ok)return toast(r.error||'الكود غير صحيح');LG.code=v;LG.exp=Date.now()+1e5;LG.at=0;LG.wa=0;_cc()}).catch(()=>toast('تعذر الاتصال بخادم التحقق'))};

// ======= v8: free phone-ownership proof via WhatsApp + owner-signed activation link =======
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const enc=s=>new TextEncoder().encode(s);
const pj=o=>b64u(enc(JSON.stringify(o)));
const jp=s=>JSON.parse(new TextDecoder().decode(ub64(s)));
const ECP={name:'ECDSA',namedCurve:'P-256'},ESG={name:'ECDSA',hash:'SHA-256'};
const signP=async p=>{const pv=JSON.parse(localStorage.getItem(K+'ovk')||'null');if(!pv)throw new Error('nokey');const key=await crypto.subtle.importKey('jwk',pv,ECP,false,['sign']);return b64u(await crypto.subtle.sign(ESG,key,enc(p)))};
const verP=async(p,sig)=>{const key=await crypto.subtle.importKey('jwk',{...window.OWNER_PUB,ext:true},ECP,false,['verify']);return crypto.subtle.verify(ESG,key,ub64(sig),enc(p))};

window.genKey=async()=>{try{const k=await crypto.subtle.generateKey(ECP,true,['sign','verify']),pv=await crypto.subtle.exportKey('jwk',k.privateKey),pb=await crypto.subtle.exportKey('jwk',k.publicKey);localStorage.setItem(K+'ovk',JSON.stringify(pv));$('#pubk').value='window.OWNER_PUB='+JSON.stringify({kty:pb.kty,crv:pb.crv,x:pb.x,y:pb.y})+';';toast('تم التوليد: انسخ السطر وضعه في config.js')}catch(e){toast('تعذر التوليد على هذا المتصفح')}};
const keyCard=()=>{const has=!!localStorage.getItem(K+'ovk');return `<div class="card"><h3>مفتاح تفعيل العملاء</h3><p class="mut">يوقّع روابط التفعيل التي ترسلها للعميل من رقم المتجر. المفتاح الخاص يبقى على هذا الجهاز فقط.</p><p>المفتاح على هذا الجهاز: <b>${has?'موجود':'غير موجود'}</b><br>المفتاح العام في config.js: <b>${window.OWNER_PUB?'مضاف':'غير مضاف'}</b></p><button class="w" onclick="genKey()">${has?'إعادة توليد (يبطل الروابط القديمة)':'توليد المفتاح'}</button><textarea id="pubk" readonly placeholder="سيظهر هنا السطر الذي تنسخه في config.js"></textarea><button class="l btn w" onclick="navigator.clipboard.writeText($('#pubk').value).then(()=>toast('تم النسخ'))">نسخ السطر</button></div>`};
const _as8=A.set;A.set=()=>{const h=_as8(),t='<div class="card"><h3>التصنيفات</h3>';return h.includes(t)?h.replace(t,keyCard()+t):h+keyCard()};
const pendView=()=>{const pl=pj({n:LG.name,e:LG.email,p:LG.phone,t:Date.now()}),msg=`طلب تفعيل حساب (${S.st.name})\nالاسم: ${LG.name}\nالبريد: ${LG.email}\nالهاتف: ${LG.phone}\nرابط التفعيل (للمالك):\n${location.origin+location.pathname}?approve=${pl}`;
 return `<h2>تفعيل الحساب</h2><div class="card"><p>لإثبات أن الرقم <b dir="ltr">${esc(LG.phone)}</b> ملكك: أرسل رسالة التفعيل من واتساب هذا الرقم إلى رقم المتجر. بعدها يصلك رابط التفعيل من رقم المتجر.</p><a class="btn g w" target="_blank" rel="noopener" href="https://wa.me/${esc(S.st.wa)}?text=${encodeURIComponent(msg)}">إرسال رسالة التفعيل على واتساب</a><br><br><p class="mut">عند وصول رابط التفعيل اضغط عليه ليُفتح حسابك مباشرة.</p><button class="l btn w" onclick="LG.step=0;render()">تعديل البيانات</button></div>`};
const _v8=V.login;V.login=()=>LG.step==3?pendView():_v8();
const _sc8=window.sendCode;window.sendCode=()=>{if(!window.OWNER_PUB)return _sc8();
 const n=$('#ln').value.trim().replace(/\s+/g,' '),e=$('#le').value.trim().toLowerCase(),p=$('#lp').value.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632);
 if(n.split(' ').length<2||n.length<6)return toast('اكتب الاسم الحقيقي (اسمين على الأقل)');if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return toast('البريد الإلكتروني غير صحيح');if(!/^01[0125]\d{8}$/.test(p))return toast('رقم الهاتف غير صحيح');
 const u=S.users.find(x=>x.phone==p);if(u&&u.blocked)return toast('هذا الحساب موقوف');LG={...LG,step:3,name:n,email:e,phone:p};render()};
let APPROVE='',APL='';const ap0=new URLSearchParams(location.search).get('approve');if(ap0){APPROVE=ap0;H='approve'}
V.approve=()=>{if(!S.admin)return `<h2>تفعيل عميل</h2><div class="warn">سجّل دخول المالك أولاً.</div><div class="card"><h3>دخول المالك</h3><label>بريد Gmail</label><input id="oe" type="email"><label>كلمة المرور</label><input id="op" type="password"><button class="dk w" onclick="ownerLogin()">دخول المالك</button></div>`;
 let d;try{d=jp(APPROVE)}catch(e){return '<h2>رابط غير صالح</h2>'}
 return `<h2>طلب تفعيل عميل</h2><div class="card"><p><b>${esc(d.n)}</b><br>${esc(d.e)}<br><span dir="ltr">${esc(d.p)}</span></p><div class="warn">قارن رقم المرسل في محادثة واتساب بالرقم أعلاه، ولا تفعّل إلا لو تطابقا.</div>${APL?`<a class="btn g w" target="_blank" rel="noopener" href="${APL}">إرسال رابط التفعيل للعميل على واتساب</a>`:`<button class="g w" onclick="doApprove()">تجهيز رابط التفعيل</button>`}</div>`};
window.doApprove=async()=>{try{const d=jp(APPROVE),pl=pj({n:d.n,e:d.e,p:d.p,t:Date.now()}),sig=await signP(pl),link=location.origin+location.pathname+'?ok='+pl+'.'+sig;APL='https://wa.me/2'+d.p+'?text='+encodeURIComponent('أهلاً '+d.n+'، اضغط على الرابط لتفعيل حسابك في '+S.st.name+':\n'+link);render()}catch(e){toast('لا يوجد مفتاح توقيع على هذا الجهاز، ولّده من الإعدادات')}};
const _d8=A.dash;A.dash=()=>(APPROVE?`<a class="card mrow owner" onclick="go('approve')"><b>طلب تفعيل عميل معلّق</b><span class="mut">اضغط للمراجعة ←</span></a>`:'')+_d8();
const actv=async()=>{const m=new URLSearchParams(location.search).get('ok');if(!m)return;const[pl,sig]=m.split('.');
 try{if(!window.OWNER_PUB||!await verP(pl,sig))throw 0;const d=jp(pl);if(Date.now()-d.t>6048e5)return toast('انتهت صلاحية رابط التفعيل، اطلب رابطاً جديداً');
  let u=S.users.find(x=>x.phone==d.p);if(u&&u.blocked)return toast('هذا الحساب موقوف');if(!u){u={id:uid(),phone:d.p,joined:new Date().toISOString(),blocked:0};S.users.push(u)}
  u.name=d.n;u.email=d.e;u.verified=true;S.me={id:u.id,name:u.name,phone:u.phone,email:u.email,verified:true};persist();history.replaceState(null,'',location.pathname);go('me');toast('تم تفعيل حسابك، أهلاً '+u.name)}catch(e){toast('رابط التفعيل غير صالح')}};
actv();

// ======= v11: owner edits only the exact element tapped =======
const anchorOf=el=>{let n=el;while(n&&n!==document.body){if(n.dataset&&n.dataset.ek)return n;n=n.parentElement}return null};
const rootOf=el=>{if(el.closest('#top'))return{id:'top',root:document.getElementById('top')};if(el.closest('#nav'))return{id:'nav',root:document.getElementById('nav')};const a=anchorOf(el);if(a)return{id:a.dataset.ek,root:a};return{id:'app',root:document.getElementById('app')}};
const keyOf=el=>{const r=rootOf(el);if(!r.root||!r.root.contains(el))return null;const path=[];let n=el;while(n&&n!==r.root){const p=n.parentElement;path.unshift(p?[...p.children].indexOf(n):0);n=p}return r.id+'|'+path.join('.')};
const resolveK=k=>{const[id,ps]=k.split('|');let n=id=='top'||id=='nav'||id=='app'?document.getElementById(id):document.querySelector(`[data-ek="${id}"]`);if(!n)return null;if(ps)for(const i of ps.split('.')){n=n.children[+i];if(!n)return null}return n};
const tagEK=()=>{let n=0;const v=H.split('/')[0];document.querySelectorAll('#app .card,#app .hero2,#app .banner,#app .pc,#app .stat,#app .mrow,#app .chips a').forEach(e=>{if(!e.dataset.ek)e.dataset.ek=v+':'+(n++)})};
const applyOV=()=>{const ov=S.site.ov||{};Object.keys(ov).forEach(k=>{const el=resolveK(k);if(!el)return;const o=ov[k];
 if(o.bg)el.style.backgroundColor=o.bg;
 if(o.img){el.style.backgroundImage=`url("${o.img}")`;el.style.backgroundSize='cover';el.style.backgroundPosition='center'}
 if(o.icon){if(el.tagName=='IMG')el.src=o.icon;else el.innerHTML=`<img src="${o.icon}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`}})};
const kindOf=t=>{if(t.tagName=='IMG'||t.tagName=='svg'||t.querySelector('svg,img'))return 'icon';if(t.textContent.trim()&&!t.querySelector('img,svg'))return 'text';return 'box'};
const pickT=e=>e.target.closest('svg,img,button,a,h1,h2,h3,h4,p,span,b,small,.im,.pr,.tag,.bd,.stat,.mrow,.card,.pc,.hero2,.banner')||e.target;
window.EKK='';window.EKKind='box';
window.openEK=(k,kind)=>{EKK=k;EKKind=kind;const o=(S.site.ov||{})[k]||{};let p=$('#ekp');if(!p){document.body.insertAdjacentHTML('beforeend','<div id="ekp"></div>');p=$('#ekp')}
 const nm=kind=='icon'?'أيقونة / صورة':kind=='text'?'نص':'مربع / كارت';
 p.innerHTML=`<div class="ekh"><b>✏️ تعديل: ${nm}</b><button class="l btn" onclick="closeEK()">✕ إغلاق</button></div>
 <p class="mut" style="margin:4px 0">التعديل يطبق على هذا العنصر فقط.</p>
 <label>لون الخلفية</label><div class="row"><input type="color" value="${o.bg||'#ffffff'}" oninput="ekSet('bg',this.value)"><button class="l btn" onclick="ekSet('bg','')">بدون لون</button></div>
 <label>صورة خلفية من الاستوديو</label><label class="upl"><input type="file" accept="image/*" hidden onchange="ekImg(this,'img',1000)">+ اختيار صورة من الاستوديو</label><button class="l btn" onclick="ekSet('img','')">حذف الصورة</button>
 ${kind=='icon'?`<label>أيقونة من الاستوديو</label><label class="upl"><input type="file" accept="image/*" hidden onchange="ekImg(this,'icon',200)">+ اختيار أيقونة من الاستوديو</label><button class="l btn" onclick="ekSet('icon','')">حذف الأيقونة</button>`:''}
 <br><br><button class="r btn w" onclick="ekReset()">استعادة الأصل لهذا العنصر</button>`;p.style.display='block'};
window.closeEK=()=>{const p=$('#ekp');if(p)p.style.display='none'};
window.ekSet=(f,v)=>{S.site.ov=S.site.ov||{};const o=S.site.ov[EKK]=S.site.ov[EKK]||{};o[f]=v;if(!o.bg&&!o.img&&!o.icon)delete S.site.ov[EKK];persist();applyOV()};
window.ekImg=(el,f,w)=>{const x=el.files[0];if(x)shrink(x,d=>{ekSet(f,d);toast('تم التطبيق')},w)};
window.ekReset=()=>{delete (S.site.ov||{})[EKK];persist();closeEK();render();toast('تم استعادة الأصل')};
document.addEventListener('click',e=>{if(!S.ed||!S.admin)return;if(e.target.closest('[contenteditable],#ekp,#edtb,#edfab,input,select,textarea,label'))return;
 const t=pickT(e),k=keyOf(t);e.preventDefault();e.stopPropagation();if(!k)return;openEK(k,kindOf(t))},true);
const _r11=render;render=function(){_r11();tagEK();applyOV()};
const _as11=window.applySite;window.applySite=()=>{_as11();applyOV()};

// ======= v12: store name changed to ELBOB STORE (applied once, owner can still edit later) =======
if(load('nm',0)<1){S.st.name='ELBOB STORE';save('nm',1);persist()}

// ======= v13: Firebase Firestore sync — owner edits go to the cloud, all customers see them live =======
const FBOK=()=>!!(window.FB_CONFIG&&window.FB_CONFIG.apiKey&&window.firebase&&firebase.firestore);
const OWNER_EMAIL='abanobjo323@gmail.com';
let FDB=null,FAUTH=null;const SYNC={last:{},timer:null,init:false};
const sj=v=>v&&typeof v=='object'?(Array.isArray(v)?'['+v.map(sj).join(',')+']':'{'+Object.keys(v).sort().filter(k=>v[k]!==undefined).map(k=>JSON.stringify(k)+':'+sj(v[k])).join(',')+'}'):JSON.stringify(v);
const clean=o=>JSON.parse(JSON.stringify(o));
const isOwnerFB=()=>!!(FAUTH&&FAUTH.currentUser&&FAUTH.currentUser.email===OWNER_EMAIL&&FAUTH.currentUser.emailVerified);
const pubSt=()=>{const s={...S.st};delete s.pin;delete s.owner;return s};
const pub=()=>({st:pubSt(),site:S.site,svc:S.svc,seo:S.seo||{},cp:S.cp||[]});
window.pushLater=()=>{clearTimeout(SYNC.timer);SYNC.timer=setTimeout(pushDiff,400)};
const pushDiff=()=>{if(!FDB||!isOwnerFB())return;const b=FDB.batch();let n=0;
 const sk=sj(pub());if(sk!==SYNC.last.settings){b.set(FDB.collection('settings').doc('main'),clean(pub()));SYNC.last.settings=sk;n++}
 ['cats','prods','revs'].forEach(c=>{const cur={};S[c].forEach((x,i)=>cur[String(x.id)]={...x,_o:i});
  Object.keys(cur).forEach(id=>{const k=c+'/'+id,s=sj(cur[id]);if(SYNC.last[k]!==s){b.set(FDB.collection(c).doc(id),clean(cur[id]));SYNC.last[k]=s;n++}});
  Object.keys(SYNC.last).filter(k=>k.startsWith(c+'/')).forEach(k=>{const id=k.slice(c.length+1);if(!cur[id]){b.delete(FDB.collection(c).doc(id));delete SYNC.last[k];n++}})});
 if(n)b.commit().catch(()=>toast('تعذر حفظ التعديل في السحابة'))};
const listen=()=>{
 FDB.collection('settings').doc('main').onSnapshot(d=>{if(!d.exists)return;const v=d.data();SYNC.init=true;
  S.st={...(v.st||{}),pin:S.st.pin,owner:S.st.owner};S.site=v.site||{};S.svc=v.svc||[];S.seo=v.seo||{};S.cp=v.cp||[];SYNC.last.settings=sj(pub());
  ['st','site','svc','seo','cp'].forEach(k=>save(k,S[k]));if(!H.startsWith('admin/edit'))render()});
 ['cats','prods','revs'].forEach(c=>FDB.collection(c).onSnapshot(s=>{if(s.empty&&!SYNC.init)return;const arr=[];
  s.forEach(d=>{const data=d.data();const x={...data};delete x._o;x.id=isNaN(+d.id)?d.id:+d.id;arr.push({x,o:data._o||0,k:c+'/'+d.id})});
  arr.sort((a,b)=>a.o-b.o);S[c]=arr.map(a=>a.x);arr.forEach(a=>SYNC.last[a.k]=sj({...a.x,_o:a.o}));
  save(c,S[c]);if(!H.startsWith('admin/edit'))render()}));
};
const initFB=()=>{if(!FBOK())return;try{if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);FDB=firebase.firestore();FAUTH=firebase.auth();listen();FAUTH.getRedirectResult().then(r=>{if(r&&r.user)ownerOK(r.user)}).catch(()=>{});FAUTH.onAuthStateChanged(u=>{if(u&&u.email===OWNER_EMAIL&&!S.admin){S.admin=true;save('adm',1);render()}})}catch(e){console.warn('Firebase',e)}};
window.googleOwner=()=>{if(!FAUTH)return toast('Firebase غير مفعّل بعد');const p=new firebase.auth.GoogleAuthProvider();
 FAUTH.signInWithPopup(p).then(r=>{if(r.user.email!==OWNER_EMAIL){FAUTH.signOut();return toast('هذا الحساب ليس حساب المالك')}
  S.admin=true;save('adm',1);toast('تم الدخول، التعديلات هتتحفظ في السحابة');window.pushLater();go('admin')}).catch(e=>toast('تعذر تسجيل الدخول: '+(e.code||'')))};
const _al13=A.login;A.login=()=>_al13()+`<div class="card"><button class="w" onclick="googleOwner()">🔐 الدخول بحساب Google (مطلوب لحفظ التعديلات للعملاء)</button></div>`;
const ownerOK=u=>{if(!u||u.email!==OWNER_EMAIL){if(u)FAUTH.signOut();toast('هذا الحساب ليس حساب المالك');return}S.admin=true;save('adm',1);toast('✅ تم الدخول، التعديلات هتتحفظ في السحابة');window.pushLater();render()};
window.googleOwner=()=>{if(!FAUTH)return toast('Firebase غير مفعّل بعد');const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
 FAUTH.signInWithPopup(p).then(r=>ownerOK(r.user)).catch(e=>{if(e.code=='auth/popup-blocked'||e.code=='auth/cancelled-popup-request'||e.code=='auth/operation-not-supported-in-this-environment'){return FAUTH.signInWithRedirect(p)}toast('تعذر تسجيل الدخول: '+(e.code||e.message))})};
const _d13=A.dash;A.dash=()=>{if(!FBOK())return `<div class="card"><b>Firebase غير مفعّل</b></div>`+_d13();
 if(isOwnerFB())return `<div class="card"><b>✅ السحابة مفعّلة: كل تعديل يظهر للعملاء فوراً</b></div>`+_d13();
 return `<div class="card" style="border-color:#F59E0B;background:#FFFBEB"><b>⚠️ التعديلات مش هتتحفظ للعملاء غير لما تسجّل الدخول بحساب Google</b><br><br><button class="w" onclick="googleOwner()">🔐 سجّل الدخول بحساب Google</button></div>`+_d13()};

initFB();

// ======= v16: full backup & restore (restore goes back to the cloud) =======
const BKK=['st','site','svc','cats','prods','revs','orders','books','users','exp','notes'];
window.bk=()=>{const d={v:2,app:'elbob',at:new Date().toISOString(),data:{}};BKK.forEach(k=>d.data[k]=S[k]);
 const blob=new Blob([JSON.stringify(d)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);
 a.download='elbob-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('تم تنزيل النسخة الاحتياطية')};
window.rs=el=>{const f=el.files[0];el.value='';if(!f)return;const r=new FileReader();
 r.onload=()=>{let d;try{d=JSON.parse(r.result)}catch(e){return toast('الملف مش نسخة احتياطية صالحة')}
  const x=d&&d.data;if(!x||!Array.isArray(x.prods)||!Array.isArray(x.cats)||!x.st)return toast('الملف مش نسخة احتياطية صالحة');
  const when=d.at?new Date(d.at).toLocaleString('ar-EG'):'تاريخ غير معروف';
  if(!confirm('استعادة النسخة من '+when+'؟\nهتتغير المنتجات والتصنيفات والإعدادات والمظهر الحالي.'))return;
  BKK.forEach(k=>{if(x[k]!==undefined)S[k]=x[k]});
  persist();render();
  toast(isOwnerFB()?'تمت الاستعادة، وجاري رفعها للسحابة':'تمت الاستعادة على هذا الجهاز. سجّل الدخول بحساب Google عشان تظهر للعملاء');
 };r.readAsText(f)};
// ======= v17: discount codes, SEO & tracking, admin pages =======
const findCp=(code,sub)=>{const k=(code||'').trim().toUpperCase();if(!k)return null;const c=(S.cp||[]).find(x=>x.on&&String(x.code).toUpperCase()==k);if(!c)return null;
 if(c.exp&&new Date(c.exp+'T23:59:59')<new Date())return null;if(+c.lim>0&&(c.used||0)>=+c.lim)return null;
 const d=c.type=='amt'?Math.min(+c.val,sub):Math.round(sub*(+c.val)/100);return{...c,d}};
window.addCp=()=>{const code=$('#cc').value.trim(),type=$('#ct').value,val=+$('#cv').value,exp=$('#ce').value,lim=+$('#cl').value||0;
 if(!code)return toast('اكتب الكود');if(!(val>0))return toast('القيمة لازم تكون أكبر من صفر');if(type=='pct'&&val>100)return toast('النسبة ما تعديش 100%');
 if((S.cp||[]).some(x=>String(x.code).toUpperCase()==code.toUpperCase()))return toast('الكود ده موجود');
 S.cp=S.cp||[];S.cp.unshift({code,type,val,exp,lim,used:0,on:1});persist();toast('تمت إضافة الكود');render()};
window.togCp=i=>{S.cp[i].on=S.cp[i].on?0:1;persist();render()};
window.delCp=i=>{if(confirm('حذف الكود؟')){S.cp.splice(i,1);persist();render()}};
window.applyCp=()=>{S.cpn=$('#cpi').value.trim();persist();render();toast(S.cpn?'تم تطبيق الكود':'تم إلغاء الكود')};
const _vc17=V.cart;V.cart=()=>{if(!S.cart.length)return _vc17();const sub=S.cart.reduce((a,i)=>a+eff(prod(i.id))*i.q,0);const cp=findCp(S.cpn,sub);
 return _vc17()+`<div class="card"><h3>كود الخصم</h3><div class="row"><input id="cpi" placeholder="ادخل الكود" value="${esc(S.cpn||'')}" style="flex:1"><button class="g btn" onclick="applyCp()">تطبيق</button></div>${cp?`<p class="star">✔ خصم ${$m(cp.d)}</p>`:(S.cpn?'<p class="low">الكود غير صالح أو منتهي</p>':'')}</div>`};
window.order=()=>{if(need('cart'))return;const del=$('#om').value=='d',ad=$('#oa').value.trim();if(del&&!ad)return toast('أدخل العنوان');
 const items=S.cart.map(i=>{const x=prod(i.id);return{id:x.id,name:x.name,q:i.q,cost:x.cost,sale:eff(x)}}),sub=items.reduce((a,i)=>a+i.sale*i.q,0);
 const cp=findCp(S.cpn,sub),dsc=cp?cp.d:0,sh=del&&!(+S.st.freeShip&&sub>=+S.st.freeShip)?+S.st.ship:0;
 const o={id:uid(),no:S.orders.length+1001,uid:S.me.id,name:S.me.name,phone:S.me.phone,addr:del?ad:'استلام من الفرع',items,disc:dsc,cpn:cp?cp.code:'',ship:sh,total:sub-dsc+sh,status:'جديد',date:new Date().toISOString(),note:''};
 items.forEach(i=>{const x=prod(i.id);x.stock=Math.max(0,x.stock-i.q);x.sold+=i.q});
 if(cp){const c=S.cp.find(x=>x.code==cp.code);if(c)c.used=(c.used||0)+1}
 S.orders.unshift(o);S.cart=[];S.cpn='';persist();note('تم استلام طلبك #'+o.no,'الإجمالي '+o.total+' '+S.st.cur);
 window.open(wa(`طلب جديد #${o.no}\nالاسم: ${o.name}\nالهاتف: ${o.phone}\n${items.map(i=>`- ${i.name} × ${i.q}`).join('\n')}\nالخصم: ${dsc} ${S.st.cur}${cp?' ('+cp.code+')':''}\nالإجمالي: ${o.total} ${S.st.cur}\nالعنوان: ${o.addr}`),'_blank');toast('تم تسجيل طلبك رقم '+o.no);go('me')};
const applySEO=()=>{const g=S.seo||{};document.title=g.title||S.st.name||'ELBOB STORE';
 const meta=(n,c)=>{let e=document.querySelector(`meta[name="${n}"]`);if(!c){if(e)e.remove();return}if(!e){e=document.createElement('meta');e.setAttribute('name',n);document.head.appendChild(e)}e.setAttribute('content',c)};
 meta('description',g.desc||'');meta('keywords',g.kw||'');meta('facebook-domain-verification',g.mver||'');meta('google-site-verification',g.gver||'');
 if(/^\d{8,20}$/.test(g.mp||'')&&!window.__mp){window.__mp=1;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',g.mp);fbq('track','PageView')}
 if(/^G-[A-Z0-9]+$/i.test(g.ga||'')&&!window.__ga){window.__ga=1;const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+g.ga;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',g.ga)}
 if(/^GTM-[A-Z0-9]+$/i.test(g.gtm||'')&&!window.__gtm){window.__gtm=1;window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtm.js?id='+g.gtm;document.head.appendChild(s)}
};
window.saveSeo=()=>{const v=id=>$('#'+id).value.trim();const mp=v('sp'),ga=v('sg'),gt=v('sgt');
 if(mp&&!/^\d{8,20}$/.test(mp))return toast('Meta Pixel ID أرقام فقط');if(ga&&!/^G-[A-Z0-9]+$/i.test(ga))return toast('رقم GA4 لازم يبدأ بـ G-');if(gt&&!/^GTM-[A-Z0-9]+$/i.test(gt))return toast('رقم GTM لازم يبدأ بـ GTM-');
 S.seo={title:v('ss'),desc:v('sd'),kw:v('sk'),mp,ga,gtm:gt,mver:v('sm'),gver:v('sgv')};persist();applySEO();toast('تم الحفظ')};
A.coupons=()=>`${at()}<h2>أكواد الخصم (غير محدودة)</h2><div class="card"><label>الكود</label><input id="cc" placeholder="مثال: SAVE10"><label>النوع</label><select id="ct"><option value="pct">نسبة %</option><option value="amt">مبلغ ثابت</option></select><label>القيمة</label><input id="cv" type="number" min="0"><label>تاريخ الانتهاء (اختياري)</label><input id="ce" type="date"><label>عدد مرات الاستخدام (0 = غير محدود)</label><input id="cl" type="number" min="0" value="0"><button class="g w" onclick="addCp()">إضافة الكود</button></div>${(S.cp||[]).map((c,i)=>`<div class="card row"><span><b>${esc(c.code)}</b> · ${c.type=='pct'?c.val+'%':$m(c.val)}<br><span class="mut">${c.exp?'ينتهي '+esc(c.exp):'بدون انتهاء'} · استُخدم ${c.used||0} ${c.lim?'من '+c.lim:'(غير محدود)'}</span></span><span><button class="l btn" onclick="togCp(${i})">${c.on?'إيقاف':'تفعيل'}</button> <button class="r btn" onclick="delCp(${i})">✕</button></span></div>`).join('')||'<p class="mut">لا توجد أكواد</p>'}`;
A.seo=()=>{const g=S.seo||{},f=(id,l,val)=>`<label>${l}</label><input id="${id}" value="${esc(val||'')}">`;
 return `${at()}<h2>محركات البحث والتتبع</h2><div class="card">${f('ss','عنوان الموقع (Title)',g.title)}${f('sd','وصف الموقع (Description)',g.desc)}${f('sk','الكلمات المفتاحية (مفصولة بفاصلة)',g.kw)}${f('sm','كود التحقق من Meta (domain verification)',g.mver)}${f('sgv','كود التحقق من Google Search Console',g.gver)}${f('sp','Meta Pixel ID (أرقام)',g.mp)}${f('sg','Google Analytics 4 (G-XXXX)',g.ga)}${f('sgt','Google Tag Manager (GTM-XXXX)',g.gtm)}<button class="w g" onclick="saveSeo()">حفظ</button><p class="mut">تيك توك وإنستغرام: الربط الكامل ليهم بند منفصل (يحتاج حساب إعلانات عندهم).</p></div>`};
at=function(){const t=[['dash','لوحة التحكم'],['prods','المنتجات'],['cats','التصنيفات والأيقونات'],['prices','الأسعار'],['coupons','أكواد الخصم'],['orders','الطلبات'],['books','الصيانة'],['users','العملاء'],['rev','التقييمات'],['acct','الحسابات'],['seo','SEO والتتبع'],['set','الإعدادات']],c=H.split('/')[1]||'dash';return `<div class="chips"><button class="l btn" onclick="go('me')">→ حسابي</button>${t.map(x=>`<button class="${c==x[0]?'on':''}" onclick="go('admin/${x[0]}')">${x[1]}</button>`).join('')}</div>`};
const _r17=render;render=function(){_r17();applySEO()};
// ======= v18: repair pickup -> ship device to the center (shipping form + center address + WhatsApp) =======
const SHIP='شحن الجهاز للمركز';
const CADDR_DEFAULT='المحافظة: القاهرة\nالمنطقة: عين شمس\nالناحية: الشرقية، عند بنزينة أبو الفتوح عبدالله\nرقم الموبايل: 01023052470\nالاسم: ابانوب جوزيف';
const CMAP_DEFAULT='https://maps.app.goo.gl/pCmHzbxcLQMKkxiN9';
if(load('ca',0)<1){S.st.caddr=CADDR_DEFAULT;S.st.cmap=CMAP_DEFAULT;save('ca',1);persist()}
window.pk=(el,k,v)=>{const vals={};document.querySelectorAll('#app input,#app textarea,#app select').forEach(x=>{if(x.id&&x.type!='file')vals[x.id]=x.value});
 R[k]=v;[...el.parentNode.children].forEach(c=>c.classList.remove('on'));el.classList.add('on');
 if(k=='sv'){render();Object.keys(vals).forEach(id=>{const x=$('#'+id);if(x)x.value=vals[id]})}};
const _rp18=V.repair;
V.repair=()=>{let h=_rp18();if(R.sv!==SHIP)return h;const cu=S.me||{};
 const block=`<div class="card"><h3>🚚 بيانات الشحن (للشركة)</h3><label>الاسم *</label><input id="sn" value="${esc(cu.name||'')}"><label>رقم الموبايل *</label><input id="sp" type="tel" inputmode="numeric" value="${esc(cu.phone||'')}"><label>المحافظة *</label><input id="sg"><label>المدينة / المنطقة *</label><input id="sc"><label>العنوان بالتفصيل *</label><textarea id="sa"></textarea><label>ملاحظات للشركة</label><textarea id="sx"></textarea></div>
 <div class="card"><h3>📍 عنوان المركز</h3><p style="white-space:pre-line">${esc(S.st.caddr||CADDR_DEFAULT)}</p><a class="btn l w" href="${esc(S.st.cmap||CMAP_DEFAULT)}" target="_blank" rel="noopener">📍 فتح اللوكيشن على الخريطة</a><p class="mut">${esc(S.st.name)}<br><span dir="ltr">${esc(S.st.phone)}</span></p></div>`;
 const btn='<button class="g w" onclick="book()">تأكيد حجز الصيانة ✓</button>';
 return h.includes(btn)?h.replace(btn,block+'<button class="g w" onclick="book()">تأكيد وإرسال الحجز وبيانات الشحن على واتساب ✓</button>'):h+block};
window.book=()=>{if(need('repair'))return;const g=i=>{const e=$('#'+i);return e?e.value.trim():''};const m=g('bm'),t=g('bt');
 if(!m||!t)return toast('اكتب الموديل واختر اليوم');
 let sh=null;if(R.sv===SHIP){sh={name:g('sn'),phone:g('sp'),gov:g('sg'),area:g('sc'),addr:g('sa'),notes:g('sx')};if(!sh.name||!sh.phone||!sh.gov||!sh.area||!sh.addr)return toast('أكمل بيانات الشحن')}
 const b={id:uid(),no:'REP-'+uid().toString(36).toUpperCase().slice(-6),uid:S.me.id,name:S.me.name,phone:S.me.phone,device:R.dt+' '+g('bb')+' '+m,issue:R.is,desc:g('bx'),date:t,slot:R.sl,svc:R.sv,ship:sh,status:'تم الاستلام',price:0,parts:0,imgs:R.im.slice(),d0:new Date().toISOString()};
 S.books.unshift(b);R.im=[];persist();note('تم استلام حجز الصيانة','حجزك '+b.no+' يوم '+t+' الساعة '+b.slot);
 let msg=`حجز صيانة ${b.no}\nالاسم: ${b.name}\nالهاتف: ${b.phone}\nالجهاز: ${b.device}\nالعطل: ${b.issue} ${b.desc}\nالموعد: ${t} ${b.slot}\nالخدمة: ${b.svc}`;
 if(sh)msg+=`\n\n--- بيانات الشحن للشركة ---\nالاسم: ${sh.name}\nالموبايل: ${sh.phone}\nالمحافظة: ${sh.gov}\nالمنطقة: ${sh.area}\nالعنوان: ${sh.addr}${sh.notes?'\nملاحظات: '+sh.notes:''}`;
 window.open(wa(msg),'_blank');toast('تم الحجز رقم '+b.no);go('bk/'+b.id)};
const _as18=A.set;A.set=()=>_as18()+`<div class="card"><h3>عنوان المركز (يظهر للعميل عند شحن الجهاز)</h3><textarea id="s_caddr">${esc(S.st.caddr||CADDR_DEFAULT)}</textarea><label>رابط اللوكيشن</label><input id="s_cmap" value="${esc(S.st.cmap||CMAP_DEFAULT)}"><button class="w" onclick="saveCaddr()">حفظ العنوان</button></div>`;
window.saveCaddr=()=>{S.st.caddr=$('#s_caddr').value.trim();S.st.cmap=$('#s_cmap').value.trim();persist();toast('تم حفظ العنوان')};
// ======= v19: bookings & orders go to the cloud; owner sees all, customer sees own (live) =======
let LO=null,LC=null;
const saveCloud=(c,x)=>{if(!FDB||!FAUTH||!FAUTH.currentUser)return toast('تعذر إرسال الحجز للسحابة، تأكد من الإنترنت');
 FDB.collection(c).doc(String(x.id)).set({...clean(x),fuid:FAUTH.currentUser.uid}).then(()=>toast('تم إرسال الحجز للمركز ✓')).catch(()=>toast('تعذر إرسال الحجز للسحابة'))};
const pushBO=()=>{if(!FDB||!isOwnerFB())return;const b=FDB.batch();let n=0;
 ['books','orders'].forEach(c=>S[c].forEach(x=>{const k=c+'/'+x.id,s=sj(x);if(SYNC.last[k]!==s){b.set(FDB.collection(c).doc(String(x.id)),clean(x),{merge:true});SYNC.last[k]=s;n++}}));
 if(n)b.commit().catch(()=>toast('تعذر حفظ تحديث الحجز/الطلب في السحابة'))};
window.pushLater=()=>{clearTimeout(SYNC.timer);SYNC.timer=setTimeout(()=>{pushDiff();pushBO()},400)};
const mergeList=(k,docs)=>{const m=new Map(S[k].map(x=>[String(x.id),x]));
 docs.forEach(d=>{const x={...d.data()};delete x.fuid;if(x.id===undefined)x.id=d.id;m.set(String(x.id),x);SYNC.last[k+'/'+String(x.id)]=sj(x)});
 S[k]=[...m.values()].sort((a,b)=>String(b.d0||b.date||'').localeCompare(String(a.d0||a.date||'')));save(k,S[k])};
const startOwnerLists=()=>{if(!FDB||!isOwnerFB()||LO)return;
 LO=[FDB.collection('books').onSnapshot(s=>{mergeList('books',s.docs);if(!H.startsWith('admin/edit'))render()}),
     FDB.collection('orders').onSnapshot(s=>{mergeList('orders',s.docs);if(!H.startsWith('admin/edit'))render()})]};
const startCustomerLists=()=>{if(!FDB||!FAUTH||!FAUTH.currentUser||isOwnerFB()||LC)return;const u=FAUTH.currentUser.uid;
 LC=['books','orders'].map(c=>FDB.collection(c).where('fuid','==',u).onSnapshot(s=>{mergeList(c,s.docs);if(!H.startsWith('admin/')&&!H.startsWith('admin/edit'))render()}))};
if(FAUTH)FAUTH.onAuthStateChanged(u=>{if(!u){FAUTH.signInAnonymously().catch(()=>{});return}if(isOwnerFB())startOwnerLists();else startCustomerLists()});
const _book19=window.book;window.book=()=>{const n=S.books.length;_book19();if(S.books.length>n)saveCloud('books',S.books[0])};
const _order19=window.order;window.order=()=>{const n=S.orders.length;_order19();if(S.orders.length>n)saveCloud('orders',S.orders[0])};
// ======= v20: customer accounts (email + password, verification by email link, login) =======
let AU={tab:'reg',wait:0,email:''};
const authMsg=er=>{const c=er&&er.code||'';const map={'auth/email-already-in-use':'البريد ده مسجّل قبل كده، ادخل من تبويب دخول','auth/invalid-email':'البريد غير صحيح','auth/weak-password':'كلمة المرور ضعيفة، 6 أحرف على الأقل','auth/wrong-password':'البريد أو كلمة المرور غلط','auth/invalid-credential':'البريد أو كلمة المرور غلط','auth/user-not-found':'البريد أو كلمة المرور غلط','auth/too-many-requests':'محاولات كثيرة، استنى شوية وحاول تاني','auth/operation-not-allowed':'لازم تفعّل Email/Password في Firebase','auth/network-request-failed':'تأكد من الإنترنت وحاول تاني','auth/requires-recent-login':'سجّل الدخول من جديد'};return map[c]||('تعذر: '+(c||er.message||''))};
const regForm=()=>`<div class="card"><h3>إنشاء حساب جديد</h3><label>الاسم بالكامل *</label><input id="ar_n" autocomplete="name"><label>رقم الموبايل *</label><input id="ar_p" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx"><label>البريد الإلكتروني *</label><input id="ar_e" type="email" autocomplete="email"><label>كلمة المرور * (6 أحرف على الأقل)</label><input id="ar_w" type="password" autocomplete="new-password"><button class="w" onclick="regSubmit()">إنشاء الحساب</button><p class="mut">هنبعت رابط تأكيد على الإيميل، ولما تضغطه الحساب يتفعّل.</p></div>`;
const loginForm=()=>`<div class="card"><h3>تسجيل الدخول</h3><label>البريد الإلكتروني</label><input id="al_e" type="email" autocomplete="username"><label>كلمة المرور</label><input id="al_w" type="password" autocomplete="current-password"><button class="w" onclick="loginSubmit()">دخول</button></div>`;
const verifyView=()=>`<div class="card"><h3>أكّد بريدك الإلكتروني</h3><p>أرسلنا رابط تأكيد على <b dir="ltr">${esc(AU.email)}</b>. اضغط الرابط، وبعدين ارجع هنا واضغط الزرار.</p><button class="g w" onclick="checkVerified()">تم التأكيد، ادخل</button><br><br><div class="row"><button class="l btn" onclick="resendVerify()">إعادة إرسال الرابط</button><button class="l btn" onclick="cancelReg()">إلغاء</button></div></div>`;
window.regSubmit=async()=>{if(!FAUTH||!FDB)return toast('الخدمة غير متاحة، تأكد من الإنترنت');
 const n=$('#ar_n').value.trim().replace(/\s+/g,' '),p=$('#ar_p').value.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632),e=$('#ar_e').value.trim().toLowerCase(),w=$('#ar_w').value;
 if(n.split(' ').length<2)return toast('اكتب اسمك بالكامل (اسمين على الأقل)');if(!/^01[0125]\d{8}$/.test(p))return toast('رقم الموبايل غير صحيح');
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))return toast('البريد غير صحيح');if(w.length<6)return toast('كلمة المرور 6 أحرف على الأقل');
 try{let u=FAUTH.currentUser;
  if(u&&u.isAnonymous){const r=await u.linkWithCredential(firebase.auth.EmailAuthProvider.credential(e,w));u=r.user}
  else{const r=await FAUTH.createUserWithEmailAndPassword(e,w);u=r.user}
  await u.updateProfile({displayName:n});
  await FDB.collection('users').doc(u.uid).set({name:n,phone:p,email:e,joined:new Date().toISOString()},{merge:true});
  await u.sendEmailVerification();
  AU.wait=1;AU.email=e;render();toast('أرسلنا رابط التأكيد على بريدك');
 }catch(er){toast(authMsg(er))}};
const finishAuth=async u=>{let d={};try{const s=await FDB.collection('users').doc(u.uid).get();d=s.exists?s.data():{}}catch(e){}
 S.me={id:u.uid,name:d.name||u.displayName||'',phone:d.phone||'',email:u.email,verified:true};AU.wait=0;AU.email='';persist();toast('أهلاً '+S.me.name);
 const b=LG.back&&LG.back!='login'?LG.back:'me';LG.back='me';go(b)};
window.checkVerified=async()=>{const u=FAUTH&&FAUTH.currentUser;if(!u||u.isAnonymous)return toast('سجّل الدخول من جديد');
 try{await u.reload();if(!FAUTH.currentUser.emailVerified)return toast('لسه ما اتأكدش، اضغط الرابط اللي في إيميلك الأول');await finishAuth(FAUTH.currentUser)}catch(er){toast(authMsg(er))}};
window.resendVerify=()=>{const u=FAUTH&&FAUTH.currentUser;if(!u)return;u.sendEmailVerification().then(()=>toast('تم إعادة إرسال الرابط')).catch(er=>toast(authMsg(er)))};
window.cancelReg=()=>{AU.wait=0;AU.email='';if(FAUTH)FAUTH.signOut().then(()=>render())};
window.loginSubmit=async()=>{if(!FAUTH)return toast('الخدمة غير متاحة، تأكد من الإنترنت');
 const e=$('#al_e').value.trim().toLowerCase(),w=$('#al_w').value;if(!e||!w)return toast('اكتب البريد والباسورد');
 try{const r=await FAUTH.signInWithEmailAndPassword(e,w);
  if(!r.user.emailVerified){AU.wait=1;AU.email=e;render();return toast('لازم تأكد بريدك الأول من الرابط اللي وصلك')}
  await finishAuth(r.user)}catch(er){toast(authMsg(er))}};
const ownerCard=()=>'';
const _vme20=V.me;V.me=()=>(S.me&&S.me.verified?_vme20():V.login());
V.login=()=>(AU.wait?verifyView():`<div class="row" style="margin-bottom:8px"><button class="${AU.tab=='reg'?'':'l '}btn" onclick="AU.tab='reg';render()">حساب جديد</button><button class="${AU.tab=='login'?'':'l '}btn" onclick="AU.tab='login';render()">دخول</button></div>`+(AU.tab=='reg'?regForm():loginForm()))+ownerCard();

// ======= v23: owner panel is isolated (separate page, Google-only login, no password on public site) =======
window.ownerLogin=()=>toast('دخول المالك من لوحة التحكم المخصصة فقط');
A.login=()=>`<h2>لوحة المالك</h2><div class="card"><p class="mut">سجّل الدخول بحساب Google المعتمد للمالك.</p><button class="w" onclick="googleOwner()">🔐 الدخول بحساب Google</button></div>`;
const _go23=window.googleOwner;window.googleOwner=()=>{if(!window.ADMIN_MODE)return toast('غير متاح');_go23()};
if(window.ADMIN_MODE){H='admin'}else if(S.admin){S.admin=false;save('adm',0)}
const _r23=render;render=function(){if(!window.ADMIN_MODE){if(H.split('/')[0]=='admin')H='home';if(S.admin){S.admin=false;save('adm',0)}}_r23()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.DP=e;nav()});
window.inst=()=>{if(window.DP){DP.prompt();DP.userChoice.then(()=>{window.DP=null;render()})}};
render();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
