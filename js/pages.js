/* ===== PAGES: isi tiap halaman ===== */
const pills=`<div class="hl"><span class="pill glass">${ic("clock",16)} Estimasi ${INFO.eta}</span><span class="pill glass">${ic("redo",16)} ${INFO.rev}</span><span class="pill glass">${ic("spark",16)} Bisa custom request</span><span class="pill glass">${ic("globe",16)} Indonesia &amp; Malaysia</span></div>`;
const connect=`<div class="connect glass"><div><h3>Ada pertanyaan?</h3><p>Hubungi langsung lewat WhatsApp atau sosial media.</p></div>${soc()}</div>`;
/* HOME */
const svc=c=>`<div class="svc glass">${md(c.img,c.n)}<div class="bd"><span class="tag">${c.cat}</span><h3>${c.n}</h3><p>${c.d}</p><a class="btn" href="#order" data-go="${COMMISSIONS.indexOf(c)}">Lihat layanan</a></div></div>`;
$("#home").innerHTML=`<section class="hero glass blur"><div class="copy"><span class="tagp">Selamat datang</span><h1>${CFG.brand}</h1><p>Jasa commission: art digital, render, render art, poster, custom watermark, dan logo design. Pesan langsung lewat WhatsApp.</p><div class="row"><a class="btn pr" href="#order">Lihat Layanan</a><a class="btn" href="#gallery">Gallery</a></div></div><img src="${IMG}logo.jpg" alt="${CFG.brand}"></section>${pills}<section><div class="sh"><h2>Layanan</h2><a class="link" href="#order">Lihat semua</a></div>${railHTML(COMMISSIONS.map(svc))}</section>${connect}`;
/* GALLERY (polaroid geser, jadi 2 baris kalau banyak) */
const gcats=["Semua",...new Set(GAL.map(g=>g.cat))];let gc="Semua";
const pol=g=>`<figure class="pol" data-g="${g.id}"><i class="tape"></i><div class="pic">${md(g.img,g.title)}</div><figcaption><small>${String(g.id).padStart(2,"0")}</small><b>${g.cat}</b></figcaption></figure>`;
$("#gallery").innerHTML=head("Album karya","Gallery","Geser untuk melihat karya lainnya, ketuk untuk memperbesar.")+`<div class="cs" id="gf">${gcats.map((c,i)=>`<button class="chip ${i?"":"on"}" data-c="${c}">${c}</button>`).join("")}</div>${railHTML([],"","gr")}`;
function drawG(){const l=GAL.filter(g=>gc=="Semua"||g.cat==gc),r=$("#gr");r.className="rail"+(l.length>6?" g2":"");r.innerHTML=l.map(pol).join("");r.scrollLeft=0;initRail(r.parentElement)}
drawG();
$("#gf").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;document.querySelectorAll("#gf .chip").forEach(x=>x.classList.toggle("on",x==b));gc=b.dataset.c;drawG()};
/* ORDER (daftar geser 2 baris, harga per negara) */
let pc="Semua";
let REGION=(()=>{try{const v=localStorage.getItem("ms_region");if(REGIONS[v])return v}catch(_){}return /^ms/i.test(navigator.language||"")?"my":"id"})();
const priceOf=c=>(c.price&&c.price[REGION])||PRICE;
const shopCard=c=>{const pr=priceOf(c);return `<article class="shop-c glass"><div class="th" data-ci="${COMMISSIONS.indexOf(c)}">${md(c.img,c.n)}<span class="cat">${c.cat}</span></div><div class="pbody"><h3>${c.n}</h3><p>${c.d}</p><div class="pz">${pr}</div><ul class="meta"><li>${ic("clock",14)} ${INFO.eta}</li><li>${ic("redo",14)} ${INFO.rev}</li></ul><a class="btn pr full" target="_blank" rel="noopener" href="${waUrl(c.n,pr,REGIONS[REGION].label)}" aria-label="Order ${c.n} via WhatsApp">${ic("whatsapp",16)}<span>Order<span class="lg"> via WhatsApp</span></span></a></div></article>`};
$("#order").innerHTML=head("Daftar commission","Order","Pilih negara dan layanan, lalu pesan lewat WhatsApp.")+`<div class="stp">${STEPS.map((s,n)=>`<div class="glass"><b>${n+1}</b><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}</div><div class="rgw"><div class="seg glass" id="rg" role="group" aria-label="Pilih negara">${Object.keys(REGIONS).map(k=>`<button class="${k==REGION?"on":""}" data-r="${k}">${REGIONS[k].label}</button>`).join("")}</div><p class="rnote">Commission dibuka untuk Indonesia dan Malaysia. Harga berbeda untuk tiap negara.</p></div><div class="cs" id="pf">${["Semua",...CATS].map((c,i)=>`<button class="chip ${i?"":"on"}" data-c="${c}">${c}</button>`).join("")}</div>${railHTML([],"sm","sr")}`;
function drawS(keep){const l=COMMISSIONS.filter(c=>pc=="Semua"||c.cat==pc),r=$("#sr"),x=keep?r.scrollLeft:0;r.className="rail sm"+(l.length>4?" g2":"");r.innerHTML=l.map(shopCard).join("");r.scrollLeft=x;initRail(r.parentElement)}
function setPc(c){pc=c;document.querySelectorAll("#pf .chip").forEach(b=>b.classList.toggle("on",b.dataset.c==c));drawS()}
$("#pf").onclick=e=>{const b=e.target.closest(".chip");if(b)setPc(b.dataset.c)};
$("#rg").onclick=e=>{const b=e.target.closest("button");if(!b)return;REGION=b.dataset.r;try{localStorage.setItem("ms_region",REGION)}catch(_){}document.querySelectorAll("#rg button").forEach(x=>x.classList.toggle("on",x==b));drawS(true)};
drawS();
/* ABOUT */
const hc=(i,b,s)=>`<div class="glass"><span class="ci">${ic(i,22)}</span><div><b>${b}</b><small>${s}</small></div></div>`;
$("#about").innerHTML=head("Profil","Tentang kami")+`<div class="prof glass"><img src="${IMG}logo.jpg" alt="${CFG.brand}"><div><h3>${CFG.brand}</h3><span class="sub">Creative commission studio</span><p>M.S Commission adalah creative studio yang menyediakan berbagai layanan desain dan karya digital, mulai dari digital illustration, character design, Minecraft render, hingga graphic design. Kami berkomitmen menghadirkan karya kreatif dengan kualitas terbaik sesuai kebutuhan dan ide pelanggan.</p><p class="exp"><b>Pengalaman</b> · 8 tahun berpengalaman menggunakan aplikasi Ibis Paint X.</p>${soc()}</div></div>
<div class="hc">${hc("clock",INFO.eta,"Estimasi pengerjaan, "+INFO.etaNote)}${hc("redo",INFO.rev,"Untuk setiap pesanan")}${hc("spark","Custom request","Ceritakan idemu lewat chat")}</div>
<section><div class="sh"><h2>Yang bisa dipesan</h2></div><div class="skills">${CATS.map(c=>`<div class="glass">${ic("spark",16)} ${c}</div>`).join("")}</div></section>
<section><div class="sh"><h2>Cuplikan karya</h2><a class="link" href="#gallery">Lihat semua</a></div><div class="tiles">${GAL.filter(g=>[1,3,5,9,10,12].includes(g.id)).map(g=>`<a href="#gallery">${md(g.img,g.title)}</a>`).join("")}</div></section>
<section><div class="note glass"><h3>Our Quality Commitment</h3><p>M.S Commission berkomitmen menghadirkan karya kreatif dengan memperhatikan kualitas, detail, dan kebutuhan setiap pelanggan. Kami mengutamakan komunikasi yang baik, proses pengerjaan yang terarah, serta hasil karya yang sesuai dengan kesepakatan commission.</p></div></section>${connect}`;
/* FAQ / CONTACT */
$("#faq").innerHTML=head("Pusat bantuan","FAQ / Contact","Jawaban singkat sebelum kamu memesan.")+`<div class="two"><div class="faq">${FAQ.map(f=>`<div class="q glass"><button>${f[0]}<i>+</i></button><div class="a"><div>${f[1]}</div></div></div>`).join("")}</div><aside><h2>Hubungi kami</h2><div class="clist">${SOCIALS.map(crow).join("")}</div></aside></div>`;
document.querySelectorAll(".q button").forEach(b=>b.onclick=()=>b.parentElement.classList.toggle("on"));
