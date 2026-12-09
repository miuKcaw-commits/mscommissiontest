/* ===== APP: navigasi, router (transisi halaman), lightbox ===== */
const NAV=[["home","Home","Home"],["gallery","Gallery","Gallery"],["order","Order","Order"],["about","About","About"],["faq","FAQ / Contact","FAQ"]];
$("#nav").innerHTML='<span id="ind"></span>'+NAV.map((n,i)=>`<a class="nav" href="#${n[0]}" data-p="${n[0]}"><small>0${i+1}</small>${ic(n[0],18)}<span>${n[1]}</span></a>`).join("");
$("#tabs").innerHTML='<span id="tind"></span>'+NAV.map(n=>`<a class="tab" href="#${n[0]}" data-p="${n[0]}">${ic(n[0],21)}<span>${n[2]}</span></a>`).join("");
$("#sidesoc").innerHTML=soc();
function place(){const a=document.querySelector("#nav .on");if(a)$("#ind").style.transform=`translateY(${a.offsetTop}px)`;const t=document.querySelector("#tabs .on");if(t){const i=$("#tind");i.style.width=t.offsetWidth+"px";i.style.transform=`translateX(${t.offsetLeft}px)`}}
let pend=null;
function route(){let h=location.hash.slice(1);if(h=="services"||h=="pricing")h="order";const t=document.getElementById(h);if(!t||!t.classList.contains("pg"))h="home";
const next=document.getElementById(h),prev=document.querySelector(".pg.on");
document.querySelectorAll(".nav,.tab").forEach(n=>n.classList.toggle("on",n.dataset.p==h));place();
const show=()=>{document.querySelectorAll(".pg").forEach(p=>p.classList.remove("on","out"));next.classList.add("on");if(pend!==null){setPc(COMMISSIONS[pend].cat);pend=null}window.scrollTo({top:0});initRails(next)};
if(prev&&prev!==next){prev.classList.add("out");setTimeout(show,180)}else show()}
addEventListener("hashchange",route);addEventListener("resize",place);route();
/* klik global: "Lihat layanan", lightbox */
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(a)pend=+a.dataset.go;
const g=e.target.closest("[data-g]"),c=e.target.closest("[data-ci]");let o=null;
if(g){const x=GAL.find(x=>x.id==g.dataset.g);o={img:x.img,t:x.title,c:x.cat}}else if(c){const x=COMMISSIONS[+c.dataset.ci];o={img:x.img,t:x.n,c:x.d}}
if(o){$("#lbi").innerHTML=o.img?`<img class="lbimg" src="${IMG+o.img}" alt="${esc(o.t)}">`:md(null,o.t);$("#lbt").textContent=o.t;$("#lbc").textContent=o.c;$("#lb").classList.add("on")}
if(e.target.id=="lb"||e.target.id=="lbx")$("#lb").classList.remove("on")});
addEventListener("keydown",e=>{if(e.key=="Escape")$("#lb").classList.remove("on")});
