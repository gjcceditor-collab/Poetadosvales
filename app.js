
(function(){
window.__shell=[].filter.call(document.body.children,function(n){return n.matches("header,main,footer,.frieze,.wa,#modal")}).map(function(n){return n.outerHTML}).join("\n");
window.__head=[].filter.call(document.head.children,function(n){return n.matches('meta[charset],meta[name="viewport"],meta[name="claude:search"],title,style#css,link[href*="fonts."]')}).map(function(n){return n.outerHTML}).join("\n");
var names=["inicio","livros","musicas","autor","coletaneas","momentos","eventos","blog","contactos","adm"];
var kb=document.getElementById("kb"),menu=document.getElementById("menu");
function show(){
var n=location.hash.slice(1);if(names.indexOf(n)<0||(n==="adm"&&!window.__owner))n="inicio";
names.forEach(function(v){document.getElementById("v-"+v).classList.toggle("on",v===n)});
Array.prototype.forEach.call(menu.querySelectorAll("a"),function(a){if(a.getAttribute("href")==="#"+n)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
closeMenu();window.scrollTo(0,0);
}
function closeMenu(){menu.classList.remove("open");kb.setAttribute("aria-expanded","false")}
kb.addEventListener("click",function(e){e.stopPropagation();var o=menu.classList.toggle("open");kb.setAttribute("aria-expanded",o)});
document.addEventListener("click",function(e){if(!menu.contains(e.target))closeMenu()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});
window.__show=show;window.addEventListener("hashchange",show);show();
})();



(function(){
var IMG={capa1:"capa-falou-o-coracao.jpg",capa2:"capa-lembranca-de-viver.jpg",estudio:"estudio.jpg",palanca:"palanca-negra.jpg",kalandula:"quedas-kalandula.jpg",pedras1:"pedras-negras-1.jpg",pedras2:"pedras-negras-2.jpg",rio:"rio-aldeia.jpg",rapidos:"rapidos.jpg",cascata:"cascata.jpg"};
var wab=document.querySelector(".wa");setTimeout(function(){wab.classList.add("show")},2500);setTimeout(function(){wab.classList.remove("show")},9000);
var lang=(function(){try{var s=localStorage.getItem("glang");if(s==="pt"||s==="en")return s}catch(e){}return /^pt/i.test(navigator.language||"pt")?"pt":"en"})();
var STANDALONE=!(window.claude&&claude.use);
var WA="244976249492",MAIL="gjcceditor@gmail.com";
var D=(function(){var el=document.getElementById("data");if(el)return JSON.parse(el.textContent);try{var l=localStorage.getItem("gjcc-data");if(l)return JSON.parse(l)}catch(e){}return window.SITE_DATA||{}})(),BOOKS=D.books||[];
function S(x){return IMG[x]||x}
function wa(m){return "https://wa.me/"+WA+"?text="+encodeURIComponent(m)}
function open_(u){var a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}
function slide(b,dup){
return '<article class="slide"'+(dup?' aria-hidden="true"':'')+'><img class="cover" src="'+S(b.c)+'" alt="'+(dup?'':'Capa de '+b.t)+'"><div><h3>'+b.t+'</h3><p>'+b.a+'</p><p>'+b.i+'</p><span class="tag">Digital</span><br><a class="btn" target="_blank" rel="noopener" href="'+(b.p||wa('Olá, quero saber mais sobre "'+b.t+'".'))+'"'+(dup?' tabindex="-1"':'')+'>Saber mais</a></div></article>'}
var track=document.getElementById("track");
function layout(){
var set=BOOKS.map(function(b){return slide(b,false)}).join(""),dupset=BOOKS.map(function(b){return slide(b,true)}).join("");
track.style.animation="none";track.innerHTML=set+dupset;
var n=BOOKS.length,first=track.children[0],second=track.children[n];
var w=second.offsetLeft-first.offsetLeft;if(!(w>0)){track.style.animation="";return}var copies=Math.max(1,Math.ceil(window.innerWidth/w));
for(var i=0;i<copies;i++)track.insertAdjacentHTML("beforeend",dupset);
track.style.setProperty("--shift",w+"px");track.style.setProperty("--dur",(w/28)+"s");
if(lang==="en"&&typeof DICT==="object")tr(track);void track.offsetWidth;track.style.animation="";
}
layout();window.addEventListener("hashchange",function(){setTimeout(layout,0)});var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(layout,250)});
var shop=document.getElementById("shop");
function renderShop(){shop.innerHTML=BOOKS.map(function(b,i){
var buy=b.p?'<a class="btn" target="_blank" rel="noopener" href="'+b.p+'">Comprar com PayPal</a>':'<a class="btn" target="_blank" rel="noopener" href="'+wa('Olá, quero comprar a versão digital de "'+b.t+'".')+'">Comprar digital</a>';
return '<div class="sbook"><img class="cover" src="'+S(b.c)+'" alt="Capa de '+b.t+'"><div><h3>'+b.t+'</h3><p>'+b.a+'. '+T(b.i)+'.</p><p>Formato: digital.</p>'+buy+(b.ph&&b.ph.length?'<button class="btn alt" type="button" data-h="'+i+'">Ver o histórico do livro</button>':'')+'</div></div>'}).join("");}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function st(n){return "\u2605".repeat(n)+"\u2606".repeat(5-n)}
var POSTS=D.posts||[],REVIEWS=D.reviews||[];
document.getElementById("posts").innerHTML=POSTS.length?POSTS.map(function(p){return '<article class="post"><small>'+esc(p.d)+'</small><h4>'+esc(p.t)+'</h4><p>'+esc(p.x)+'</p></article>'}).join(""):'<p class="empty">As novidades do autor vão aparecer aqui.</p>';
document.getElementById("reviews").innerHTML=REVIEWS.length?REVIEWS.map(function(r){return '<article class="post"><small>'+esc(r.d)+'</small><h4>'+esc(r.n)+'</h4><p>Site '+st(r.s)+' Atendimento '+st(r.a)+'</p><p>'+esc(r.x)+'</p></article>'}).join(""):'<p class="empty">Seja o primeiro leitor a deixar a sua avaliação.</p>';
var ALBUMS=D.albums||[];
function fd(s){try{return new Intl.DateTimeFormat(lang==="en"?"en-GB":"pt-PT",{dateStyle:"long"}).format(new Date(s+"T12:00:00"))}catch(e){return s}}
var sel="",chips=document.getElementById("chips"),albumsEl=document.getElementById("albums");
function renderAlbums(){
chips.innerHTML='<button type="button" class="chip'+(sel?'':' on')+'" data-a="">Todos</button>'+ALBUMS.map(function(a){return '<button type="button" class="chip'+(sel===a.id?' on':'')+'" data-a="'+a.id+'">'+esc(a.t)+'</button>'}).join("");
albumsEl.innerHTML=ALBUMS.filter(function(a){return !sel||a.id===sel}).map(function(a){return '<section class="album"><h3>'+esc(a.t)+'</h3><p class="adate"><time datetime="'+a.d+'">'+T('Publicado em')+' '+fd(a.d)+'</time></p><p>'+esc(a.x)+'</p><div class="gal">'+a.p.map(function(p){return '<figure><img src="'+S(p[0])+'" alt="'+esc(p[1])+'" loading="lazy"><figcaption>'+esc(p[2])+'</figcaption></figure>'}).join("")+'</div></section>'}).join("");
}
chips.addEventListener("click",function(e){var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(a===null)return;sel=a;renderAlbums()});
var cards=document.getElementById("mom-cards");
function cardsHtml(){return ALBUMS.map(function(a){return '<a class="acard" href="#momentos" data-a="'+a.id+'"><img src="'+S(a.p[0][0])+'" alt="" loading="lazy"><div><h3>'+esc(a.t)+'</h3><small>'+fd(a.d)+'</small><small>'+a.p.length+' '+T(a.p.length>1?'fotografias':'fotografia')+'</small></div></a>'}).join("")}
cards.innerHTML=cardsHtml();
cards.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest(".acard");if(c){sel=c.getAttribute("data-a");renderAlbums()}});
renderAlbums();
function wire(id,sub){
var f=document.getElementById(id),err=document.getElementById(id+"-err");
function collect(){
if(!f.checkValidity()){err.textContent=T("Preencha todos os campos com dados válidos. O telefone deve levar o indicativo, por exemplo +244.");f.reportValidity();return null}
err.textContent="";var t="Olá, GJCC-EDITOR.\n",s="";
Array.prototype.forEach.call(f.elements,function(el){if(!el.name)return;var l=f.querySelector('label[for="'+el.id+'"]'),n=l&&l.firstChild;t+=(n?(n._o||n.nodeValue):el.name)+": "+el.value.trim()+"\n";if(el.name===sub)s=el.value});
return {t:t,s:s}}
document.getElementById(id+"-wa").addEventListener("click",function(){var d=collect();if(d)open_(wa(d.t))});
document.getElementById(id+"-mail").addEventListener("click",function(){var d=collect();if(d)open_("mailto:"+MAIL+"?subject="+encodeURIComponent("GJCC-EDITOR: "+d.s)+"&body="+encodeURIComponent(d.t))})}
wire("cf","serv");wire("ef","modo");
var DICT={"Início":"Home","Meus livros":"My books","Minhas músicas":"My music","Sobre o autor":"About the author","Coletâneas":"Anthologies","Momentos":"Moments","Eventos":"Events","Contactos":"Contact",
"Escritor, cantor, radialista e editor. Palavras que guardam a terra e a gente.":"Writer, singer, radio host and publisher. Words that keep the land and its people.","Ver os livros":"See the books","Falar comigo":"Talk to me",
"Livros em destaque":"Featured books","Saber mais":"Learn more","Ver todos os momentos":"See all moments","Falar com a GJCC-EDITOR":"Talk to GJCC-EDITOR",
"Agendar um atendimento, pedir uma edição, comprar um livro, publicar em formato digital ou criar um site para escritor.":"Book a consultation, request an edition, buy a book, publish digitally or create a website for a writer.",
"Nome completo":"Full name","Telefone com indicativo":"Phone with country code","E-mail":"Email","Que tipo de serviço pretende":"Which service do you need","Mensagem explicando":"Your message","Escolha uma opção":"Choose an option",
"Agendar um atendimento":"Book a consultation","Edição de um livro":"Book editing","Compra de um livro":"Buy a book","Publicação digital":"Digital publishing","Criação de um site para escritor":"Website for a writer",
"Enviar por WhatsApp":"Send by WhatsApp","Enviar por e-mail":"Send by email","Loja.":"Shop.","Livros em formato digital, com pagamento online pela PayPal. Para qualquer dúvida, fale connosco no WhatsApp.":"Digital books, with online payment through PayPal. For any question, talk to us on WhatsApp.",
"Formato: digital.":"Format: digital.","Comprar com PayPal":"Buy with PayPal","Comprar digital":"Buy digital","Novas músicas em breve. Volte a visitar esta página.":"New music coming soon. Please visit again.",
"Gabriel José Carlos Cambinza escreve, canta, fala ao microfone e edita. Assina os seus trabalhos com a marca GJCC-EDITOR.":"Gabriel José Carlos Cambinza writes, sings, speaks on the radio and publishes. He signs his work with the GJCC-EDITOR brand.",
"É autor de “Falou o Coração”, publicado em Angola em 2026 pelas Edições JMR/Mundo Latino, e de “Lembrança de Viver”.":"He is the author of “Falou o Coração”, published in Angola in 2026 by Edições JMR/Mundo Latino, and of “Lembrança de Viver”.",
"Contactar":"Get in touch","As coletâneas serão publicadas aqui em breve.":"The anthologies will be published here soon.","Fotografias organizadas por álbuns, cada uma com a sua descrição e a data de publicação.":"Photographs arranged in albums, each with a description and publication date.",
"Todos":"All","No estúdio":"In the studio","Paisagens de Angola":"Landscapes of Angola","Rios e aldeias":"Rivers and villages","Gabriel no estúdio, com auscultadores e microfone.":"Gabriel in the studio, with headphones and microphone.",
"Fotografias da natureza e de lugares de Angola.":"Photographs of nature and places in Angola.","Imagens de rios e de vida à beira da água.":"Images of rivers and life by the water.","Publicado em":"Published on","fotografias":"photos","fotografia":"photo",
"Apresentações das obras, presenciais ou virtuais, em qualquer parte do mundo.":"Presentations of the works, in person or virtual, anywhere in the world.","Próximos eventos":"Upcoming events","Vídeos das apresentações":"Presentation videos","Agendar uma apresentação":"Book a presentation",
"Quer uma apresentação de uma obra na sua escola, livraria, biblioteca ou comunidade, ou online? Preencha o pedido.":"Would you like a presentation at your school, bookshop, library or community, or online? Fill in the request.",
"Tipo de apresentação":"Type of presentation","Presencial":"In person","Virtual (online)":"Virtual (online)","Cidade e país":"City and country","Data pretendida":"Preferred date",
"Os próximos eventos serão anunciados aqui.":"Upcoming events will be announced here.","Os vídeos das apresentações serão publicados aqui.":"Presentation videos will be published here.","Detalhes":"Details","Ver vídeo":"Watch video",
"Novidades":"News","Avaliações dos leitores":"Reader reviews","Deixe a sua avaliação":"Leave your review","Avalie o site e o atendimento. A sua avaliação é enviada ao autor e publicada aqui depois de aprovada.":"Rate the site and the service. Your review is sent to the author and published here once approved.",
"Site":"Website","Atendimento":"Service","O seu nome (opcional)":"Your name (optional)","Comentário (opcional)":"Comment (optional)","Enviar avaliação":"Send review","As novidades do autor vão aparecer aqui.":"The author's news will appear here.",
"Seja o primeiro leitor a deixar a sua avaliação.":"Be the first reader to leave a review.","Telefone":"Phone","© 2026 GJCC-EDITOR. Todos os direitos reservados.":"© 2026 GJCC-EDITOR. All rights reserved.","Fale connosco!":"Talk to us!","Respondemos pelo WhatsApp":"We reply on WhatsApp",
"Preencha todos os campos com dados válidos. O telefone deve levar o indicativo, por exemplo +244.":"Please fill in every field with valid data. The phone number must include the country code, for example +244."};
function T(s){return lang==="en"&&typeof DICT==="object"&&DICT[s]?DICT[s]:s}
function tr(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,l=[];while(n=w.nextNode())l.push(n);
l.forEach(function(n){var o=n._o!==undefined?n._o:n.nodeValue,k=o.trim();if(k&&DICT[k]){n._o=o;n.nodeValue=lang==="en"?o.replace(k,DICT[k]):o}})}
function ok(u){return /^(https?:\/\/|\/_blob\/)/.test(u)?u:"#"}
var EVENTS=(D.events||[]).slice().sort(function(a,b){return a.d>b.d?1:-1}),VIDEOS=(D.videos||[]).slice().sort(function(a,b){return a.d<b.d?1:-1});
function ytThumb(u){var m=STANDALONE&&/(?:youtu\.be\/|v=)([\w-]{11})/.exec(u||"");return m?"https://img.youtube.com/vi/"+m[1]+"/hqdefault.jpg":""}
function vcard(v){var bg=v.img?S(v.img):ytThumb(v.u);return '<article class="vcard"'+(bg?' style="background-image:linear-gradient(#0d1914aa,#0d1914f0),url('+esc(bg)+')"':'')+'><small>'+fd(v.d)+'</small><h4>'+esc(v.t)+'</h4>'+(v.f?'<button class="btn" type="button" data-v="'+esc(ok(v.f))+'">Ver vídeo</button>':'')+(v.u?'<a class="btn'+(v.f?' alt':'')+'" target="_blank" rel="noopener" href="'+esc(ok(v.u))+'">Ver vídeo</a>':'')+'</article>'}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v]");if(!b)return;var c=b.closest(".vcard");c.classList.add("playing");c.removeAttribute("style");c.innerHTML='<video controls autoplay playsinline src="'+b.getAttribute("data-v")+'"></video>'});
function renderEv(){
document.getElementById("events").innerHTML=EVENTS.length?EVENTS.map(function(e){return '<article class="post"><small>'+fd(e.d)+'</small><h4>'+esc(e.t)+'</h4><p>'+esc(e.l)+' ('+esc(e.m)+')</p>'+(e.u?'<a class="btn" target="_blank" rel="noopener" href="'+ok(e.u)+'">Detalhes</a>':'')+'</article>'}).join(""):'<p class="empty">Os próximos eventos serão anunciados aqui.</p>';
document.getElementById("videos").innerHTML=VIDEOS.length?'<div class="vgrid">'+VIDEOS.map(vcard).join("")+'</div>':'<p class="empty">Os vídeos das apresentações serão publicados aqui.</p>';
document.getElementById("mvideos").innerHTML=VIDEOS.length?'<h3 class="sub">Vídeos</h3><div class="vgrid">'+VIDEOS.map(vcard).join("")+'</div>':''}
function renderAll(){renderShop();renderEv();renderMore();renderAlbums();cards.innerHTML=cardsHtml();tr(document.body)}
function setLg(){document.documentElement.lang=lang;Array.prototype.forEach.call(document.querySelectorAll("#lg button"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===lang?"true":"false")})}
document.getElementById("lg").addEventListener("click",function(e){var l=e.target.getAttribute&&e.target.getAttribute("data-l");if(!l||l===lang)return;lang=l;try{localStorage.setItem("glang",lang)}catch(x){}setLg();layout();renderAll()});
setLg();
function renderMore(){
document.getElementById("bio-text").innerHTML=(D.bio||[]).map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+'<a class="btn" href="#contactos">Contactar</a>';
var an=D.anth||[];document.getElementById("anth").innerHTML=an.length?an.map(function(a){return '<article class="post">'+(a.img?'<img class="cover" style="max-width:9rem;margin-bottom:.6rem" src="'+esc(S(a.img))+'" alt="">':'')+'<small>'+(a.d?fd(a.d):'')+'</small><h4>'+esc(a.t)+'</h4><p>'+esc(a.x||"")+'</p></article>'}).join(""):'<div class="empty">As coletâneas serão publicadas aqui em breve.</div>';
var mu=D.music||[];document.getElementById("music").innerHTML=mu.length?mu.map(function(m){return '<article class="post"><small>'+T(m.kind||"Música")+'</small><h4>'+esc(m.t)+'</h4>'+(m.f?'<audio controls preload="none" src="'+esc(ok(m.f))+'"></audio>':'')+(m.u?'<a class="btn" target="_blank" rel="noopener" href="'+esc(ok(m.u))+'">Ouvir</a>':'')+(m.x?'<p class="poem">'+esc(m.x)+'</p>':'')+'</article>'}).join(""):'<div class="empty">Novas músicas em breve. Volte a visitar esta página.</div>'}
var modal=document.getElementById("modal");
function openHist(i){var b=BOOKS[i],it=[{img:b.c,n:"Capa"}].concat(b.ph||[]);modal.querySelector(".mc").innerHTML='<h3>'+esc(b.t)+'</h3><div class="gal">'+it.map(function(x){return '<figure><img src="'+esc(S(x.img))+'" alt="'+esc(x.n||"")+'"><figcaption>'+esc(x.n||"")+'</figcaption></figure>'}).join("")+'</div>';modal.hidden=false;tr(modal)}
modal.addEventListener("click",function(e){if(e.target===modal||e.target.hasAttribute("data-x"))modal.hidden=true});
shop.addEventListener("click",function(e){var h=e.target.getAttribute&&e.target.getAttribute("data-h");if(h)openHist(+h)});
DICT["Poema"]="Poem";DICT["Vídeos"]="Videos";DICT["Palanca negra"]="Sable antelope";DICT["Quedas de Kalandula"]="Kalandula Falls";DICT["Pedras Negras ao entardecer"]="Black Rocks at sunset";DICT["Pedras Negras, de dia"]="Black Rocks, by day";DICT["Rio e aldeia"]="River and village";DICT["Rápidos do rio"]="River rapids";DICT["Cascata no rio"]="Waterfall on the river";DICT["Utilizador (e-mail)"]="User (email)";DICT["Senha"]="Password";DICT["Entrar"]="Sign in";DICT["Ver o histórico do livro"]="View the book's history";DICT["Capa"]="Cover";DICT["Fechar"]="Close";DICT["Ouvir"]="Listen";DICT["Música"]="Music";DICT["Poesia"]="Poetry";
renderAll();

/* ---- GJCC-ADM (apenas proprietário) ---- */
var AUTH_EMAIL="gjcceditor@gmail.com",AUTH_HASH="b89220bb358e8ef166116c924095496ab09c7baae5f243c8dbc80a56a271a9d0",fails=0;
function authed(){try{return sessionStorage.getItem("gauth")==="1"}catch(e){return false}}
async function sha(s){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.prototype.map.call(new Uint8Array(b),function(x){return ("0"+x.toString(16)).slice(-2)}).join("")}
function loginRender(){document.getElementById("adm").innerHTML='<p class="lead">Área reservada. Entre com o seu utilizador e a sua senha.</p><form id="lf" novalidate><label for="l-mail">Utilizador (e-mail)</label><input id="l-mail" type="email" autocomplete="username"><label for="l-pass">Senha</label><input id="l-pass" type="password" autocomplete="current-password"><p id="l-err" class="err" role="alert"></p><button class="btn" type="submit">Entrar</button></form>'}
document.getElementById("adm").addEventListener("submit",async function(e){e.preventDefault();var er=document.getElementById("l-err");
if(fails>=5){er.textContent="Demasiadas tentativas. Aguarde meio minuto.";return}
if(!(window.crypto&&crypto.subtle)){er.textContent="Abra o site por um endereço seguro (https).";return}
var ok=document.getElementById("l-mail").value.trim().toLowerCase()===AUTH_EMAIL&&(await sha("gjcc|"+document.getElementById("l-pass").value))===AUTH_HASH;
if(ok){try{sessionStorage.setItem("gauth","1")}catch(x){}fails=0;admRender()}else{fails++;er.textContent="Utilizador ou senha incorretos.";if(fails>=5)setTimeout(function(){fails=0},30000)}});

var SEC=(function(){try{return sessionStorage.getItem("gsec")||"books"}catch(e){return "books"}})(),draft={},EI=-1,AS=null;
var SPEC={
books:{n:"Livros",f:[["t","Título"],["a","Autor"],["i","Editora e ano"],["k","Tipo (Livro, Poema…)"],["p","Link de pagamento da PayPal (https://…)"],["c","Capa","img"],["ph","Histórico: até 4 fotos com nome","photos"]]},
events:{n:"Eventos",f:[["t","Título"],["d","Data","date"],["l","Local ou plataforma"],["m","Modo","sel:Presencial|Virtual (online)"],["u","Link de detalhes (https://…)"]]},
videos:{n:"Vídeos",f:[["t","Título"],["d","Data","date"],["u","Link do vídeo (https://…)"],["f","Ou carregar um vídeo","file:video"],["img","Imagem de pré-visualização (fundo do vídeo)","img"]]},
albums:{n:"Momentos (álbuns)",f:[["t","Nome do álbum"],["x","Descrição","area"],["d","Data de publicação","date"],["p","Fotografias e legendas","gallery"]]},
anth:{n:"Coletâneas",f:[["t","Título"],["x","Descrição","area"],["d","Data","date"],["img","Imagem","img"]]},
music:{n:"Músicas e poesias",f:[["t","Título"],["kind","Tipo","sel:Música|Poesia"],["f","Ficheiro de áudio","file:audio"],["u","Ou link (https://…)"],["x","Texto da poesia","area"]]},
posts:{n:"Blog: novidades",f:[["t","Título"],["d","Data","date"],["x","Texto","area"]]},
reviews:{n:"Blog: avaliações",f:[["n","Nome"],["d","Data","date"],["s","Estrelas do site (1 a 5)","num"],["a","Estrelas do atendimento (1 a 5)","num"],["x","Comentário","area"]]}};
function stat(m){var e=document.getElementById("adm-st");if(e)e.textContent=m}
function shrink(file){return new Promise(function(res){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.72))};im.onerror=function(){res(null)};im.src=r.result};r.readAsDataURL(file)})}
function exportData(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["window.SITE_DATA="+JSON.stringify(D,null,1)+";\n"],{type:"text/javascript"}));a.download="data.js";document.body.appendChild(a);a.click();a.remove()}
async function up(file){if(STANDALONE){if(!/^image\//.test(file.type)){stat("Neste modo só é possível carregar imagens. Para vídeo ou áudio use um link.");return null}return await shrink(file)}if(!AS)AS=await claude.use("assets");if(!AS){stat("Sem permissão para carregar ficheiros.");return null}
try{var r=await AS.upload(file);return r.url}catch(e){stat("Não foi possível carregar: "+(e.message||e.code));return null}}
function buildDoc(){var j=JSON.stringify(D).replace(/</g,"\\u003c");
return '<!DOCTYPE html>\n<html lang="pt"><head>'+window.__head+'</head><body>\n'+window.__shell+'\n<script type="application/json" id="data">'+j+'<\/script>\n<script id="app">'+document.getElementById("app").textContent+'<\/script>\n<script id="app2">'+document.getElementById("app2").textContent+'<\/script>\n</body></html>'}
async function pub(){if(STANDALONE){try{localStorage.setItem("gjcc-data",JSON.stringify(D))}catch(e){stat("Memória cheia: use imagens mais pequenas.");return}location.reload();return}stat("A publicar…");var ART=await claude.use("artifact");if(!ART){stat("Sem permissão para publicar.");return}
try{await ART.publish(buildDoc())}catch(e){stat("Não foi possível publicar: "+(e.code||e.message))}}
function collect(){var f=document.getElementById("adm-f");if(!f)return;
Array.prototype.forEach.call(f.querySelectorAll("[data-k]"),function(el){draft[el.dataset.k]=el.type==="number"?Number(el.value):el.value});
Array.prototype.forEach.call(f.querySelectorAll("[data-phn]"),function(el){var i=+el.dataset.phn;draft.ph=draft.ph||[];draft.ph[i]=draft.ph[i]||{};draft.ph[i].n=el.value});
Array.prototype.forEach.call(f.querySelectorAll("[data-gc]"),function(el){var x=draft.p[+el.dataset.gc];x[1]=el.value;x[2]=el.value})}
function formRender(){var sp=SPEC[SEC],h="";
sp.f.forEach(function(F){var k=F[0],l=F[1],ty=F[2]||"text",v=draft[k];
if(ty==="photos"){var ph=draft.ph||[];h+='<label>'+l+'</label>';for(var i=0;i<4;i++){var p=ph[i]||{};h+='<div class="slot">'+(p.img?'<img class="thumb" src="'+esc(S(p.img))+'" alt="">':'')+'<input type="file" accept="image/*" data-ph="'+i+'"><input type="text" placeholder="Nome da foto" value="'+esc(p.n||"")+'" data-phn="'+i+'"></div>'}}
else if(ty==="gallery"){var g=draft.p||[];h+='<label>'+l+'</label>'+g.map(function(x,i){return '<div class="slot"><img class="thumb" src="'+esc(S(x[0]))+'" alt=""><input type="text" value="'+esc(x[2]||"")+'" placeholder="Legenda" data-gc="'+i+'"><button type="button" class="chip" data-a="gdel" data-i="'+i+'">Remover</button></div>'}).join("")+'<input type="file" accept="image/*" multiple data-g="1">'}
else if(ty==="img"||ty.indexOf("file")===0){var acc=ty==="img"?"image/*":ty.split(":")[1]+"/*";h+='<label>'+l+'</label>'+(v&&ty==="img"?'<img class="thumb" src="'+esc(S(v))+'" alt="">':(v?'<p class="adate">Ficheiro carregado.</p>':''))+'<input type="file" accept="'+acc+'" data-u="'+k+'">'}
else if(ty==="area"){h+='<label for="d-'+k+'">'+l+'</label><textarea id="d-'+k+'" rows="4" data-k="'+k+'">'+esc(v||"")+'</textarea>'}
else if(ty.indexOf("sel:")===0){h+='<label for="d-'+k+'">'+l+'</label><select id="d-'+k+'" data-k="'+k+'">'+ty.slice(4).split("|").map(function(o){return '<option'+(v===o?' selected':'')+'>'+o+'</option>'}).join("")+'</select>'}
else{h+='<label for="d-'+k+'">'+l+'</label><input id="d-'+k+'" data-k="'+k+'" type="'+(ty==="num"?"number":ty)+'" value="'+esc(v==null?"":v)+'">'}});
document.getElementById("adm-f").innerHTML=h}
function admRender(){if(!authed()){loginRender();return}var h='<div class="chips">'+Object.keys(SPEC).concat(["bio"]).map(function(k){return '<button type="button" class="chip'+(k===SEC?' on':'')+'" data-s="'+k+'">'+(k==="bio"?"Biografia":SPEC[k].n)+'</button>'}).join("")+'</div><p class="lead">Área reservada ao proprietário. '+(STANDALONE?'As alterações ficam guardadas neste navegador. Use “Descarregar data.js” e coloque o ficheiro na pasta js do site para as publicar.':'Cada alteração é publicada no site e fica guardada no código.')+'</p><div class="arow"><button class="chip" type="button" data-a="logout">Sair</button>'+(STANDALONE?'<button class="chip" type="button" data-a="export">Descarregar data.js</button><button class="chip" type="button" data-a="reset">Repor dados originais</button>':'')+'</div><p id="adm-st" class="err" role="status"></p>';
if(SEC==="bio"){h+='<label for="bio-ta">Biografia (separe os parágrafos com uma linha em branco)</label><textarea id="bio-ta" rows="10">'+esc((D.bio||[]).join("\n\n"))+'</textarea><button class="btn" type="button" data-a="savebio">Guardar e publicar</button>'}
else{var sp=SPEC[SEC],L=D[SEC]||[];
h+='<h3 class="sub">'+sp.n+'</h3>'+(L.length?L.map(function(x,i){return '<div class="arow"><span>'+esc(x.t||x.n||"Item")+'</span><button class="chip" type="button" data-a="edit" data-i="'+i+'">Editar</button><button class="chip" type="button" data-a="del" data-i="'+i+'">Remover</button></div>'}).join(""):'<p class="empty">Ainda não há itens.</p>')+'<h3 class="sub">'+(EI<0?'Novo item':'Editar item')+'</h3><div id="adm-f"></div><button class="btn" type="button" data-a="save">Guardar e publicar</button>'+(EI>=0?'<button class="btn alt" type="button" data-a="new">Cancelar</button>':'')}
document.getElementById("adm").innerHTML=h;if(SEC!=="bio")formRender()}
var admEl=document.getElementById("adm");
admEl.addEventListener("click",async function(e){var b=e.target.closest("[data-s],[data-a]");if(!b)return;
if(b.dataset.s){SEC=b.dataset.s;try{sessionStorage.setItem("gsec",SEC)}catch(x){}EI=-1;draft={};admRender();return}
var a=b.dataset.a,i=+b.dataset.i;
if(a==="logout"){try{sessionStorage.removeItem("gauth")}catch(x){}admRender()}else if(a==="export"){exportData()}else if(a==="reset"){try{localStorage.removeItem("gjcc-data")}catch(x){}location.reload()}else if(a==="edit"){EI=i;draft=JSON.parse(JSON.stringify(D[SEC][i]));admRender()}
else if(a==="new"){EI=-1;draft={};admRender()}
else if(a==="del"){if(b.dataset.c){D[SEC].splice(i,1);await pub()}else{b.dataset.c=1;b.textContent="Confirmar remoção"}}
else if(a==="gdel"){collect();draft.p.splice(i,1);formRender()}
else if(a==="savebio"){D.bio=document.getElementById("bio-ta").value.split(/\n\s*\n/).map(function(s){return s.trim()}).filter(Boolean);await pub()}
else if(a==="save"){collect();if(!(draft.t||draft.n)){stat("Preencha o título ou o nome.");return}
if(draft.ph)draft.ph=draft.ph.filter(function(p){return p&&p.img}).slice(0,4);
if(SEC==="books"&&!draft.id)draft.id=Date.now();
var L=D[SEC]=D[SEC]||[];if(EI>=0)L[EI]=draft;else L.push(draft);await pub()}});
admEl.addEventListener("change",async function(e){var el=e.target;if(el.type!=="file"||!el.files.length)return;collect();stat("A carregar…");var u;
if(el.dataset.u){u=await up(el.files[0]);if(u)draft[el.dataset.u]=u}
else if(el.dataset.ph!==undefined){u=await up(el.files[0]);if(u){var i=+el.dataset.ph;draft.ph=draft.ph||[];draft.ph[i]=draft.ph[i]||{};draft.ph[i].img=u}}
else if(el.dataset.g){draft.p=draft.p||[];for(var j=0;j<el.files.length;j++){u=await up(el.files[j]);if(u)draft.p.push([u,"",""])}}
stat("");formRender()});
if(STANDALONE){window.__owner=true;document.getElementById("adm-link").hidden=false;admRender();window.__show()}else if(window.claude&&claude.use){claude.use("user").then(function(u){return u?u.isOwner():false}).then(function(o){if(o){window.__owner=true;document.getElementById("adm-link").hidden=false;admRender();window.__show()}}).catch(function(){})}
var score={};
Array.prototype.forEach.call(document.querySelectorAll(".stars"),function(el){
var k=el.getAttribute("data-k"),h="";for(var i=1;i<=5;i++)h+='<button type="button" aria-label="'+i+' de 5" data-v="'+i+'">\u2605</button>';
el.innerHTML=h;
el.addEventListener("click",function(e){var v=e.target.getAttribute&&e.target.getAttribute("data-v");if(!v)return;score[k]=+v;
Array.prototype.forEach.call(el.children,function(b){b.classList.toggle("on",+b.getAttribute("data-v")<=score[k])})})});
document.getElementById("r-send").addEventListener("click",function(){
var e=document.getElementById("r-err");
if(!score.site||!score.atend){e.textContent="Escolha as estrelas para o site e para o atendimento.";return}
e.textContent="";var c=document.getElementById("r-msg").value.trim();
open_(wa("Avaliação do site GJCC-EDITOR.\nNome: "+(document.getElementById("r-name").value.trim()||"não indicado")+"\nSite: "+score.site+"/5\nAtendimento: "+score.atend+"/5"+(c?"\nComentário: "+c:"")+"\nAutorizo a publicação desta avaliação no blog."))});
})();
