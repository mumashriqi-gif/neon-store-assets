/* NEON STORE — full design (same as the Neon site). Uses only the store's own content. */
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function E(h){var d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function R(fn){try{var a=[].slice.call(arguments,1);if(window.RMZ&&RMZ[fn])RMZ[fn].apply(RMZ,a)}catch(e){}}
var SV=function(d,f){return'<svg viewBox="0 0 24 24" '+(f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')+'>'+d+'</svg>'};
var I={menu:SV('<path d="M4 7h16M4 12h16M4 17h16"/>'),search:SV('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),user:SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),cart:SV('<path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>'),home:SV('<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>'),grid:SV('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'),play:SV('<path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.3-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z"/>',1),tv:SV('<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="m8 2 4 4 4-4"/>'),star:SV('<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9Z"/>',1),gem:SV('<path d="M7 3h10l4.5 6L12 21 2.5 9Z"/><path d="M2.5 9h19M9 3 7.5 9 12 21l4.5-12L15 3"/>'),pad:SV('<path d="M6.5 7h11c2.6 0 3.9 2.8 4.4 6.6.4 2.7-1.4 4.1-2.9 2.8l-2.3-2.1H7.3L5 16.4c-1.5 1.3-3.3-.1-2.9-2.8C2.6 9.8 3.9 7 6.5 7Z"/><path d="M7 10v3M5.5 11.5h3"/>'),wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3A3 3 0 0 0 7 9.3c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.7.7 2.3.8 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.8-.1Z"/></svg>',ig:SV('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>')};
var PAL=[["#2a5fd0","#0c1840"],["#c02a3a","#3a0810"],["#7a2fc0","#1e0b3a"],["#1a9a8a","#06302c"],["#d08a1a","#3a2006"],["#1d5d9b","#0c1b2e"]];
function icFor(t){t=t||"";if(/أفلام|مسلسل|مشاهد|نتفل|ستريم|stream/i.test(t))return I.play;if(/ألعاب|العاب|game/i.test(t))return I.pad;if(/جميع|كل|all/i.test(t))return I.grid;if(/اشتراك|أشتراك|أشـتراك/.test(t))return I.gem;return I.star}

function init(){
 var H=document.documentElement;if(H.getAttribute("data-nx3"))return;H.setAttribute("data-nx3","1");
 var old=document.getElementById("ns-bg");if(old)old.remove();
 var oh=$("header.sticky");if(!oh)return;
 var logoEl=$("img",oh),logo=logoEl?logoEl.src:"",name=(logoEl&&logoEl.alt)||"NEON STORE";
 var nm=name.split(/\s+/),n1=nm[0],n2=nm.slice(1).join(" ");
 var navLinks=$$("nav a",oh).map(function(a){return{href:a.getAttribute("href"),t:a.textContent.replace(/\s+/g," ").replace(/^[-\s]+|[-\s]+$/g,"").trim()}});
 var isHome=location.pathname==="/"||location.pathname==="";

 /* loader (first visit of the session) */
 try{if(!sessionStorage.getItem("nx-l2")){sessionStorage.setItem("nx-l2","1");var L=E('<div class="nxload"><img alt="" src="'+esc(logo)+'"><b>'+esc(name)+'</b></div>');document.body.appendChild(L);setTimeout(function(){L.classList.add("done");setTimeout(function(){L.remove()},600)},1000)}}catch(e){}

 /* header */
 var hd=E('<header class="nxh"><div class="nxw"><div class="nxbar"><div><button class="nxb" data-a="menu" aria-label="القائمة">'+I.menu+'<span class="hide-m">القائمة</span></button></div><a class="nxlogo" href="/"><img src="'+esc(logo)+'" alt=""><div><b>'+esc(n1)+'</b>'+(n2?'<small>'+esc(n2)+'</small>':'')+'</div></a><div><button class="nxb hide-m" data-a="cur" aria-label="العملة"><svg viewBox="0 0 1124.14 1256.39" fill="currentColor" style="width:18px;height:20px"><path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg></button><button class="nxb hide-m" data-a="search" aria-label="بحث">'+I.search+'</button><button class="nxb hide-m" data-a="auth" aria-label="حسابي">'+I.user+'</button><button class="nxb" data-a="cart" aria-label="السلة">'+I.cart+'<rmz-cart-count>0</rmz-cart-count></button></div></div><nav class="nxnav">'+navLinks.map(function(l){return'<a href="'+esc(l.href)+'"'+(l.href===location.pathname?' class="on"':'')+'>'+esc(l.t)+'</a>'}).join("")+'</nav></div></header>');
 oh.parentNode.insertBefore(hd,oh);
 var oc=$("rmz-cart-count",oh);
 function syncCount(){var v=oc?oc.textContent.trim():"0";$$(".nxh rmz-cart-count,.nxbn rmz-cart-count").forEach(function(x){if(x.textContent!==v)x.textContent=v})}
 if(oc){new MutationObserver(syncCount).observe(oc,{childList:true,characterData:true,subtree:true});syncCount()}
 function act(a){if(a==="menu"){try{openMobileMenu()}catch(e){}}else if(a==="cur")R("showCurrencyModal");else if(a==="search")R("showSearch");else if(a==="auth")R("showAuth");else if(a==="cart")R("showCart")}
 document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-a]");if(b&&(b.closest(".nxh")||b.closest(".nxbn"))){e.preventDefault();act(b.getAttribute("data-a"))}});
 var sf=function(){hd.classList.toggle("solid",scrollY>30)};addEventListener("scroll",sf,{passive:true});sf();

 /* bottom nav (mobile) */
 document.body.appendChild(E('<nav class="nxbn"><a href="/" class="'+(isHome?"on":"")+'">'+I.home+'<span>الرئيسية</span></a><button data-a="menu">'+I.grid+'<span>الأقسام</span></button><button data-a="cart" class="mid"><span class="c">'+I.cart+'</span><span>السلة</span><rmz-cart-count>0</rmz-cart-count></button><button data-a="search">'+I.search+'<span>بحث</span></button><button data-a="auth">'+I.user+'<span>حسابي</span></button></nav>'));
 syncCount();

 /* footer */
 var of=$("footer.border-t");
 if(of){var desc=$("#footerDesc",of),soc=$$("a[target=_blank]",of),pays=$$("img[src*='payments']",of);
  var colH=$$("h4",of),cols=colH.map(function(h){var nv=h.nextElementSibling;return{t:h.textContent.trim(),items:nv?$$("a,button",nv):[]}});
  var ft=E('<footer class="nxfoot"><div class="nxw"><div class="nxtop"><a href="#" data-top>للأعلى ↑</a></div><div class="nxsoc"></div><div class="nxfg"><div><div class="nxfl"><img src="'+esc(logo)+'" alt=""><b>'+esc(name)+'</b></div><p>'+(desc?esc(desc.textContent.trim()):"")+'</p></div></div><div class="nxfbot"><span>'+esc(($("p.text-zinc-600",of)||{textContent:""}).textContent.replace(/\s+/g," ").trim())+'</span><div class="nxpays"></div></div></div></footer>');
  soc.forEach(function(a){var w=/whatsapp/i.test(a.href);var x=E('<a target="_blank" rel="noopener noreferrer" aria-label="'+(w?"WhatsApp":"Instagram")+'">'+(w?I.wa:/instagram/i.test(a.href)?I.ig:I.star)+'</a>');x.href=a.href;$(".nxsoc",ft).appendChild(x)});
  cols.forEach(function(c){var d=E('<div><h4>'+esc(c.t)+'</h4><ul></ul></div>');c.items.forEach(function(it){var li=document.createElement("li");if(it.tagName==="A"){var a=document.createElement("a");a.href=it.getAttribute("href");a.textContent=it.textContent.trim();li.appendChild(a)}else{var b=document.createElement("button");b.textContent=it.textContent.trim();var oc2=it.getAttribute("onclick")||"";b.onclick=function(){if(/showCart/.test(oc2))R("showCart");else if(/showAuth/.test(oc2))R("showAuth")};li.appendChild(b)}$("ul",d).appendChild(li)});$(".nxfg",ft).appendChild(d)});
  pays.forEach(function(p){var i=document.createElement("img");i.src=p.src;i.alt=p.alt;i.title=p.title;$(".nxpays",ft).appendChild(i)});
  of.parentNode.insertBefore(ft,of);
  $("[data-top]",ft).onclick=function(e){e.preventDefault();scrollTo({top:0,behavior:"smooth"})};
 }
 H.classList.add("nx");

 if(isHome)buildHome(logo,navLinks);
}

var A=((document.currentScript&&document.currentScript.src)||"https://cdn.jsdelivr.net/gh/mumashriqi-gif/neon-store-assets@main/theme/neon.js").replace(/theme\/neon\.js.*$/,"img2/");
var L={watch:"/category/streaming",subs:"/category/general",games:"/category/games",all:"/products"};
var D={
hero:[{t1:"نيون وفّر لك",t2:"اللي تحبه بأقوى سعر",d:"نتفلكس، أمازون برايم، IPTV وكل اشتراكات المشاهدة بضمان كامل المدة وتسليم من دقيقة.",b:"تسوّق الحين",u:L.watch,c:"#1d5d9b",img:"hero-wolf.webp",ch:["نتفلكس|15 ر.س","IPTV|4K","برايم|-48%"]},
{t1:"عالم الألعاب",t2:"كله عند نيون",d:"اطلب أي لعبة تبغاها على حساب خاص: بلايستيشن، إكس بوكس وPC. الطلب مجاني، ونتواصل معك على الواتساب ونعطيك السعر.",b:"اطلب لعبتك",u:L.games,c:"#2a4fb8",img:"hero-pad.webp",ch:["PS Plus|إضافي","شدات|ببجي","فيبكس|فورتنايت"]},
{t1:"أدوات الذكاء الاصطناعي",t2:"على إيميلك الخاص",d:"جيمناي خاص يبدأ من 8.99 ر.س، وكانفا برو للسنة كاملة بـ 14.99 ر.س بس.",b:"اشترك الحين",u:L.subs,c:"#147a8a",img:"hero-ai.webp",ch:["جيمناي|خاص","كانفا برو|14.99","شات جي بي تي|"]}],
promos:[{t:"خيارك الأول\nللمشاهدة!",g:"نتفلكس، برايم، IPTV",img:"promo1.webp",u:L.watch,c1:"#ffb84d",c2:"#e0661f"},{t:"نيون ستور\nاختيارك الأذكى",g:"ضمان كامل المدة",img:"promo2.webp",u:L.all,c1:"#1b5c96",c2:"#0b1f38"},{t:"كل ألعابك\nعلى حساب خاص!",g:"بلايستيشن، إكس بوكس، PC",img:"promo3.webp",u:L.games,c1:"#ff5d74",c2:"#9c1b3f"}],
cats:[{n:"اشتراكات المشاهدة",img:"cat-watch.webp",u:L.watch,c1:"#1d4f8c",c2:"#0a1a33"},{n:"الألعاب",img:"cat-games.webp",u:L.games,c1:"#3a3fb0",c2:"#0b0f33"},{n:"الذكاء الاصطناعي والتصميم",img:"cat-ai.webp",u:L.subs,c1:"#137a78",c2:"#06221f"},{n:"منتجات أخرى",img:"cat-other.webp",u:L.subs,c1:"#6d3fc2",c2:"#1a0b33"},{n:"كل المنتجات",u:L.all}],
worT:"استمتع بعالم نيون، حيث المتجر الأقوى",worS:"اختر عالمك وشوف كل منتجاته",
worlds:[["نتفلكس وبرايم",L.watch,1],["عالم IPTV",L.watch,2],["عالم الألعاب",L.games,3],["الذكاء الاصطناعي",L.subs,5],["التصميم والمونتاج",L.subs,6],["اشتراكات التطبيقات",L.subs,7],["يوزرات مميزة",L.all,8],["كل المنتجات",L.all,9]],
stT:"« نيون ستور مو مجرد متجر »",stS:"أرقام نفتخر فيها ونلتزم فيها مع كل طلب",
stats:[["bolt",1,"دقيقة","أسرع تسليم","وأقصى مدة 12 ساعة"],["shield",100,"%","ضمان كامل المدة","على كل الباقات"],["clock",7,"أيام","تذكير قبل الانتهاء","برسالة واتساب"],["star",5,"/5","تقييم العملاء","من المشترين الموثقين"]],
revT:"قالوا عن نيون ستور",
faq:[["ما هو نيون ستور؟","متجر إلكتروني للاشتراكات الرقمية: منصات المشاهدة، الألعاب، وأدوات الذكاء الاصطناعي والتصميم، بأسعار مناسبة وخدمة سريعة."],["كم ياخذ تسليم الطلب؟","من دقيقة واحدة إلى 12 ساعة كحد أقصى حسب المنتج."],["وش هو الضمان الذهبي؟","ضمان كامل المدة على كل الباقات، لو صار أي خلل في اشتراكك خلال المدة نعوضك."],["كيف أقبل دعوة جيمناي أو كانفا؟","توصلك رسالة دعوة على إيميلك، تفتحها وتقبل الدعوة. لجيمناي لازم تطلع من العائلة الحالية قبل القبول."],["وش طرق الدفع المتوفرة؟","مدى، فيزا، ماستركارد، Apple Pay، STC Pay، والتحويل البنكي."],["هل تذكروني قبل ما ينتهي اشتراكي؟","إيه، نرسل لك تذكير على الواتساب قبل الانتهاء بـ7 أيام عشان تجدد بدون انقطاع."]],
ftrs:[["rocket","يوصلك أسرع شي","السرعة أساس نيون، طلبك يوصلك من دقيقة لين 12 ساعة بالكثير."],["coin","الأكثر توفير دائماً","أسعارنا تبدأ من 6.99 ر.س، وتقدر تختار الشهر أو الثلاث أو الست أو السنة."],["shield","الضمان والتعويض","ضمان ذهبي كامل المدة، لو صار أي خلل نعوضك فوراً."]],
wa:"966566990976"};
var I2={bolt:SV('<path d="M13.5 2 4.5 13.5H11L9.5 22l10-12.5H13Z"/>',1),shield:SV('<path d="M12 2.5 4 5.5v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10v-6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),clock:SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),star:I.star,rocket:SV('<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14.5 4.5c3-1.5 5.5-1.5 5.5-1.5s0 2.5-1.5 5.5L13 14l-3-3Z"/><path d="M10 11 6.5 10 9 7.5h4M13 14l1 3.5-2.5 2.5v-4"/>'),coin:SV('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>')};
var CHP=["top:14%;right:6%","bottom:22%;right:0","top:30%;left:2%"];
function br(s){return esc(s).replace(/\n/g,"<br>")}

function buildHome(logo,navLinks){
 var H=document.documentElement,box=$("main>div.max-w-7xl");if(!box)return;
 var secs=[].slice.call(box.children).filter(function(s){return s.tagName==="SECTION"});
 var home=E('<div class="nxhome"></div>');box.parentNode.insertBefore(home,box);
 H.classList.add("nx-home");
 var wolf=A+"wolf.svg",rv=[];
 var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");$$(".cnt",e.target).forEach(count);io.unobserve(e.target)}})},{threshold:.08}):null;
 function add(el){home.appendChild(el);el.classList.add("nxrv");rv.push(el);if(io)io.observe(el);else el.classList.add("in")}
 function hdr(t,extra){return'<div class="nxfh"><div><h2>'+esc(t)+'</h2></div><div class="nxnavs">'+(extra||'')+'<button data-d="1" aria-label="السابق">›</button><button data-d="-1" aria-label="التالي">‹</button></div></div>'}

 /* 1 hero slider: design slides + the store's own banner(s) */
 var banners=[];secs.forEach(function(s){if(!$(".glass-card",s)&&!$("h2",s)&&$$("img",s).length){$$("img",s).forEach(function(i){var a=i.closest("a");banners.push({src:i.currentSrc||i.src,href:a?a.getAttribute("href"):""})});s.classList.add("nx-done")}});
 var hero=E('<section class="nxhero"><div class="nxsc nxslides"></div><button class="nxarr p" aria-label="السابق">›</button><button class="nxarr n" aria-label="التالي">‹</button><div class="nxdots"></div></section>');
 var sl=$(".nxslides",hero);
 D.hero.forEach(function(h){sl.appendChild(E('<div class="nxslide nxs" style="background:radial-gradient(ellipse 55% 80% at 30% 55%,'+h.c+' 0%,color-mix(in srgb,'+h.c+' 35%,#000) 45%,#05080d 82%)"><div class="nxsg"><div class="nxst"><h2>'+br(h.t1)+'<br><em>'+br(h.t2)+'</em></h2><p>'+esc(h.d)+'</p><a class="nxsbtn" href="'+h.u+'">'+esc(h.b)+'</a></div><div class="nxsa"><div class="nxring" style="border-color:'+h.c+'88"></div><img class="nxphoto" src="'+A+h.img+'" alt="">'+h.ch.map(function(x,i){var p=x.split("|");return'<span class="nxchip" style="'+CHP[i]+'">'+esc(p[0])+(p[1]?' <b>'+esc(p[1])+'</b>':'')+'</span>'}).join("")+'</div></div></div>'))});
 banners.forEach(function(m){sl.appendChild(E((m.href?'<a href="'+esc(m.href)+'"':'<div')+' class="nxslide nxbn1"><img src="'+esc(m.src)+'" alt=""></'+(m.href?'a':'div')+'>'))});
 var n=sl.children.length,dots=$(".nxdots",hero),cur=0,tm;
 function mark(){$$("button",dots).forEach(function(b,j){b.classList.toggle("on",j===cur)})}
 function go(i){cur=(i+n)%n;var rtl=getComputedStyle(sl).direction==="rtl";sl.scrollTo({left:(rtl?-1:1)*cur*sl.clientWidth,behavior:"smooth"});mark()}
 function auto(){clearInterval(tm);tm=setInterval(function(){var r=hero.getBoundingClientRect();if(!document.hidden&&r.bottom>0&&r.top<innerHeight)go(cur+1)},5000)}
 for(var k=0;k<n;k++)(function(k){var b=document.createElement("button");b.setAttribute("aria-label",k+1);b.onclick=function(){go(k);auto()};dots.appendChild(b)})(k);
 $(".nxarr.p",hero).onclick=function(){go(cur-1);auto()};$(".nxarr.n",hero).onclick=function(){go(cur+1);auto()};
 sl.addEventListener("scroll",function(){var i=Math.round(Math.abs(sl.scrollLeft)/sl.clientWidth);if(i!==cur){cur=i;mark()}},{passive:true});
 mark();auto();home.appendChild(hero);

 /* 2 promos */
 var pr=E('<section class="nxw nxpromos"></section>');
 D.promos.forEach(function(p){pr.appendChild(E('<a class="nxpromo" href="'+p.u+'" style="background:linear-gradient(160deg,'+p.c1+','+p.c2+')"><img src="'+A+p.img+'" alt="" loading="lazy"><h3>'+br(p.t)+'</h3><span>'+esc(p.g)+'</span></a>'))});
 add(pr);
 /* 3 circles */
 var cs=E('<section class="nxw nxcircles"><div class="nxsc"></div></section>');
 D.cats.forEach(function(c){cs.firstChild.appendChild(E('<a class="nxcir" href="'+c.u+'"'+(c.c1?' style="--c1:'+c.c1+';--c2:'+c.c2+'"':'')+'><div class="nxdisc"><img class="crest" src="'+wolf+'" alt="">'+(c.img?'<img class="ph" src="'+A+c.img+'" alt="" loading="lazy">':'<span class="ic">'+I.grid+'</span>')+'</div><b>'+esc(c.n)+'</b></a>'))});
 add(cs);
 /* the store's own links (kept) */
 secs.forEach(function(s){var links=$$("a.group",s).filter(function(a){return $("img",a)});if(!$("h2",s)&&links.length&&!s.classList.contains("nx-done")){var p2=E('<section class="nxw nxpromos nxreal"></section>');links.forEach(function(a){var im=$("img",a);p2.appendChild(E('<a class="nxpromo" href="'+esc(a.getAttribute("href"))+'"><img src="'+esc(im.currentSrc||im.src)+'" alt=""><h3>'+esc(a.textContent.replace(/\s+/g," ").trim())+'</h3></a>'))});add(p2);s.classList.add("nx-done")}});
 /* 4 product shelves (the store's real products) */
 var first=true;
 secs.forEach(function(s){if(!$(".products-lazy-container",s))return;
  var h=$("h2",s),title=h?h.textContent.trim():"";
  var fs=E('<section class="nxfeat"><img class="bgw" src="'+wolf+'" alt=""><div class="nxw">'+hdr(title)+'<div class="nxsc nxtrack"></div></div></section>');
  var tr2=$(".nxtrack",fs);s.classList.add("nx-done");fs.style.display="none";add(fs);arrows(fs,tr2);
  var tries=0;(function wait(){var pc=$(".products-content",s);var cards=$$(".products-content .glass-card.group",s).filter(function(c){return!c.closest(".swiper-slide-duplicate")});
   if(cards.length){cards.forEach(function(c){tr2.appendChild(card(c))});fs.style.display=""}
   else if(pc&&/لا توجد/.test(pc.textContent)){fs.remove()}
   else if(tries++<60)setTimeout(wait,250);else{s.classList.remove("nx-done");fs.remove()}})()});
 /* 5 worlds */
 var ws=E('<section class="nxw nxworlds"><div class="nxwh"><img src="'+wolf+'" alt=""><h2>'+esc(D.worT)+'</h2><p>'+esc(D.worS)+'</p></div><div class="nxwg"></div></section>');
 D.worlds.forEach(function(w,i){$(".nxwg",ws).appendChild(E('<a class="nxworld" href="'+w[1]+'"><span class="o"></span><span class="i"><img src="'+A+'w'+w[2]+'.webp" alt="" loading="lazy"></span><img class="crest" src="'+wolf+'" alt=""><span class="lab">'+esc(w[0])+'</span></a>'))});
 add(ws);
 /* 6 stats */
 var st=E('<section class="nxstats"><div class="nxw"><h2>'+esc(D.stT)+'</h2><p>'+esc(D.stS)+'</p><div class="nxsg3"></div></div></section>');
 D.stats.forEach(function(x){$(".nxsg3",st).appendChild(E('<div class="nxstat"><div class="ic">'+I2[x[0]]+'</div><b><span class="cnt" data-n="'+x[1]+'">'+x[1]+'</span> '+esc(x[2])+'</b><span>'+esc(x[3])+'</span><small>'+esc(x[4])+'</small></div>'))});
 add(st);
 /* 7 reviews (the store's real reviews) */
 secs.forEach(function(s){if(!$(".reviews-swiper",s))return;
  var all=$("a[href*='review']",s);
  var rs=E('<section class="nxw nxrevs">'+hdr(D.revT,all?'<a class="all" href="'+esc(all.getAttribute("href"))+'">'+esc(all.textContent.trim())+' ‹</a>':'')+'<div class="nxsc"></div></section>');
  var tr=$(".nxsc",rs);
  $$(".reviews-swiper .swiper-slide:not(.swiper-slide-duplicate) .glass-card",s).forEach(function(c){var nn=$("h4",c),p=$("p",c),k=$$(".fa-star",c).length||5;var nm=nn?nn.textContent.trim():"";tr.appendChild(E('<div class="nxrc"><div class="av">'+esc((nm[0]||"?").toUpperCase())+'</div><h4>'+esc(nm)+'</h4><div class="st">'+"★★★★★".slice(0,k)+'</div><p>'+esc(p?p.textContent.trim():"")+'</p></div>'))});
  arrows(rs,tr);add(rs);s.classList.add("nx-done")});
 /* 8 FAQ */
 var fq=E('<section class="nxw"><div class="nxwh"><h2>الأسئلة الشائعة</h2></div><div class="nxfaqs"></div></section>');
 D.faq.forEach(function(f){$(".nxfaqs",fq).appendChild(E('<details class="nxfaq"><summary><i>+</i>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>'))});
 add(fq);
 /* 9 features */
 var ft=E('<section class="nxw nxftrs"></section>');
 D.ftrs.forEach(function(f){ft.appendChild(E('<div class="nxft"><div class="ic">'+I2[f[0]]+'</div><h3>'+esc(f[1])+'</h3><p>'+esc(f[2])+'</p></div>'))});
 add(ft);
 /* anything else the store adds later stays visible */
 secs.forEach(function(s){if(!s.classList.contains("nx-done")&&!$(".products-lazy-container",s))home.appendChild(s)});
 /* WhatsApp button */
 document.body.appendChild(E('<a class="nxwa" href="https://wa.me/'+D.wa+'" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">'+I.wa+'</a>'));
 setTimeout(function(){rv.forEach(function(e){if(e.getBoundingClientRect().top<innerHeight){e.classList.add("in");$$(".cnt",e).forEach(count)}})},350);
}
function count(el){if(el.__c)return;el.__c=1;var to=+el.getAttribute("data-n"),t0=performance.now();(function step(t){var k=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)})(t0)}

function card(c){
 var a=$("a[href*='/product/']",c),im=$("img",c),h=$("h3",c),btn=$("button[onclick*='addToCart']",c),pb=$(".mb-3",c);
 var href=a?a.getAttribute("href"):"#",idm=btn?(btn.getAttribute("onclick")||"").match(/addToCart\((\d+)/):null;
 var el=E('<a class="nxpc" href="'+esc(href)+'"><div class="nxpimg">'+(im?'<img src="'+esc(im.currentSrc||im.src)+'" alt="" loading="lazy">':'')+'</div><div class="nxpbody"><h4>'+esc(h?h.textContent.trim():"")+'</h4><div class="nxpr"></div><button class="nxadd" type="button">🛒 '+esc(btn?btn.textContent.trim():"عرض المنتج")+'</button></div></a>');
 if(pb)$(".nxpr",el).innerHTML=pb.innerHTML;
 $(".nxadd",el).addEventListener("click",function(e){e.preventDefault();e.stopPropagation();if(idm)R("addToCart",+idm[1]);else location.href=href});
 return el}

function arrows(sec,tr){$$(".nxnavs button",sec).forEach(function(b){b.onclick=function(){var d=+b.getAttribute("data-d");tr.scrollBy({left:d*tr.clientWidth*.8*(getComputedStyle(tr).direction==="rtl"?1:-1),behavior:"smooth"})}})}

if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
