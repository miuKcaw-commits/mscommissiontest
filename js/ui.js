/* ===== UI HELPER: ikon, media, rail geser, pager, sosial ===== */
const I={
home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
gallery:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
order:'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
faq:'<path d="M21 12a8 8 0 01-11.5 7.2L3 21l1.8-6.5A8 8 0 1121 12z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
redo:'<path d="M3 12a9 9 0 0115-6.7L21 8M21 3v5h-5M21 12a9 9 0 01-15 6.7L3 16M3 21v-5h5"/>',
spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
channel:'<path d="M4 11v2a1 1 0 001 1h2l5 4V6L7 10H5a1 1 0 00-1 1z"/><path d="M16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
whatsapp:{f:1,p:'<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>'},
tiktok:{f:1,p:'<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'}};
const ic=(k,s=20)=>{const v=I[k];return v.f?`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${v.p}</svg>`:`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`};
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IMG="assets/img/";
const md=(s,alt)=>`<div class="md">${s?`<img src="${IMG+esc(s)}" alt="${esc(alt)}" loading="lazy" draggable="false">`:`<div class="ph">${ic("gallery",26)}<span>Gambar menyusul</span></div>`}</div>`;
const head=(tag,t,p)=>`<div class="head"><span class="tagp">${tag}</span><h2>${t}</h2>${p?`<p>${p}</p>`:""}</div>`;
/* sosial: klik langsung ke akun; url kosong = redup (segera hadir) */
const socUrl=s=>s.k=="whatsapp"?waGen():s.url;
const soc=()=>`<div class="soc">${SOCIALS.map(s=>{const u=socUrl(s);return u?`<a class="sb" href="${u}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}">${ic(s.k,20)}</a>`:`<span class="sb off" role="img" aria-label="${s.label} (segera hadir)" title="${s.label} — segera hadir">${ic(s.k,20)}</span>`}).join("")}</div>`;
const crow=s=>{const u=socUrl(s);const inner=`<span class="ci">${ic(s.k,22)}</span><span class="ct"><b>${s.label}</b><small>${u?(s.handle||"Buka"):"Segera hadir"}</small></span>${u?ic("right",18):""}`;return u?`<a class="crow glass" href="${u}" target="_blank" rel="noopener noreferrer">${inner}</a>`:`<div class="crow glass off">${inner}</div>`};
/* rail geser: swipe (HP), drag + panah (desktop), titik penunjuk */
const railHTML=(items,cls="",id="")=>`<div class="railw" data-rail><button class="ar l" aria-label="Sebelumnya">${ic("left")}</button><div class="rail ${cls}" ${id?`id="${id}"`:""}>${items.join("")}</div><button class="ar r" aria-label="Berikutnya">${ic("right")}</button></div><div class="dots"></div>`;
function initRail(w){const r=w.querySelector(".rail"),d=w.nextElementSibling,l=w.querySelector(".l"),rr=w.querySelector(".r");
const upd=()=>{const max=r.scrollWidth-r.clientWidth,can=max>6;w.classList.toggle("scrolls",can);l.disabled=r.scrollLeft<=4;rr.disabled=r.scrollLeft>=max-4;
if(d){const n=can?Math.max(2,Math.ceil(r.scrollWidth/r.clientWidth-.05)):0;if(d.children.length!=n)d.innerHTML="<i></i>".repeat(n);const a=can?Math.round(r.scrollLeft/max*(n-1)):0;[...d.children].forEach((t,k)=>t.classList.toggle("on",k==a));d.style.display=can?"flex":"none"}};
if(!w._i){w._i=1;r.addEventListener("scroll",upd,{passive:true});addEventListener("resize",upd);
l.onclick=()=>r.scrollBy({left:-r.clientWidth*.8,behavior:"smooth"});rr.onclick=()=>r.scrollBy({left:r.clientWidth*.8,behavior:"smooth"});
let sx=0,sl=0,down=false,moved=false;
r.addEventListener("mousedown",e=>{if(e.button)return;down=true;moved=false;sx=e.clientX;sl=r.scrollLeft});
addEventListener("mousemove",e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){moved=true;r.classList.add("drag")}if(moved)r.scrollLeft=sl-dx});
addEventListener("mouseup",()=>{if(!down)return;down=false;r.classList.remove("drag");if(moved){r._m=1;setTimeout(()=>r._m=0,0)}});
r.addEventListener("click",e=>{if(r._m){e.preventDefault();e.stopPropagation()}},true)}
upd()}
const initRails=root=>root.querySelectorAll("[data-rail]").forEach(initRail);
/* pager */
function pager(box,total,per,cur,go){const n=Math.ceil(total/per);box.innerHTML=n<2?"":`<button class="pg-b" data-p="${cur-1}" ${cur==0?"disabled":""} aria-label="Sebelumnya">‹</button>${Array.from({length:n},(_,k)=>`<button class="pg-b ${k==cur?"on":""}" data-p="${k}">${k+1}</button>`).join("")}<button class="pg-b" data-p="${cur+1}" ${cur==n-1?"disabled":""} aria-label="Berikutnya">›</button>`;box.onclick=e=>{const b=e.target.closest(".pg-b");if(b&&!b.disabled)go(+b.dataset.p)}}
