"use strict";

// The Markdown files in the vault are the single source of truth.
const pages = {
  inicio: "README.md",
  controle1: "controle-I/README.md",
  "controle1-unidade1": "controle-I/Unidade-1.md",
  "controle1-unidade2": "controle-I/Unidade-2.md",
  "controle1-unidade3": "controle-I/Unidade-3.md",
  controle2: "controle-II/README.md",
  "controle2-unidade1": "controle-II/Unidade-1.md",
  "controle2-unidade2": "controle-II/Unidade-2.md",
  "controle2-unidade3": "controle-II/Unidade-3.md",
  matlab: "matlab/anotações.md",
  pratica: "matlab/materiais.md",
};
const fallbackTitles = {};
const base = new URL("./", location.href);
const github = "https://github.com/enthonyaraujo/control_systems";
const $ = selector => document.querySelector(selector);
const article = $("#article"), toc = $("#toc"), mobileTOC = $("#mobile-toc");
const keyByPath = new Map(Object.entries(pages).map(([key,path]) => [path,key]));
const cache = new Map();
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[ch]));
const normal = s => String(s).toLowerCase().normalize("NFD").replace(/\p{M}/gu,"");
const slug = s => normal(s).replace(/[^\w\s-]/g,"").trim().replace(/\s+/g,"-") || "secao";
const encodePath = path => path.split("/").map(encodeURIComponent).join("/");
const sourceURL = path => new URL(encodePath(path),base).href;
const githubURL = (path, folder = false) => github + "/" + (folder ? "tree" : "blob") + "/main/" + encodePath(path);
let seq = 0, current = null, diagramVersion = 0, diagramQueue = Promise.resolve();
let searchPromise, searchSeq=0;

function validNote(path) {
  return /^(?:controle-I{1,2}|matlab)\/[^\\]*\.md$/i.test(path) && !path.split("/").includes("..");
}
function noteRoute(key,path,anchor="") {
  if (key === "doc") return "#doc/" + encodeURIComponent(path) + (anchor ? "/" + encodeURIComponent(anchor) : "");
  return "#" + key + (anchor ? "/" + encodeURIComponent(anchor) : "");
}
function route() {
  const [key, part, third] = location.hash.slice(1).split("/");
  try {
    if (key === "doc" && part && validNote(decodeURIComponent(part))) return {key,path:decodeURIComponent(part),anchor:third ? decodeURIComponent(third) : ""};
    const known = Object.hasOwn(pages,key) ? key : "inicio";
    return {key:known,path:pages[known],anchor:part ? decodeURIComponent(part) : ""};
  } catch { return {key:"inicio",path:pages.inicio,anchor:""}; }
}
function getSource(path) {
  if (!cache.has(path)) cache.set(path,fetch(sourceURL(path)).then(res => {
    if (!res.ok) throw Error("HTTP " + res.status);
    return res.text();
  }).catch(error => { cache.delete(path); throw error; }));
  return cache.get(path);
}
function theme(value) {
  document.documentElement.dataset.theme=value;
  $("#theme").setAttribute("aria-label",value === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
  try {localStorage.setItem("control-theme",value)} catch {}
}
let saved;
try {saved=localStorage.getItem("control-theme")} catch {}
theme(saved==="dark"||saved==="light" ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
$("#theme").addEventListener("click",() => {
  theme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  if(current) renderDiagrams(seq);
});
$(".skip").addEventListener("click",event => {
  event.preventDefault(); $("#content").focus(); $("#content").scrollIntoView();
});

if (window.marked) marked.use({gfm:true,extensions:[
  {
    name:"displayMath",level:"block",
    start(src){const at=src.indexOf("$$");return at<0?undefined:at;},
    tokenizer(src){ const m=src.match(/^\$\$\s*\n?([\s\S]+?)\n?\s*\$\$(?:\n|$)/); if(m)return {type:"displayMath",raw:m[0],text:m[1].trim()}; },
    renderer(token){return '<div class="math-display" data-tex="'+esc(token.text)+'"></div>\n';}
  },
  {
    name:"inlineMath",level:"inline",
    start(src){const at=src.indexOf("$");return at<0?undefined:at;},
    tokenizer(src){
      const quoted=src.match(/^\$`([^\n]*?)`\$/);
      if(quoted)return {type:"inlineMath",raw:quoted[0],text:quoted[1]};
      const m=src.match(/^\$(?![\s$`])((?:\\.|[^$\n\\])+?)\$(?!\$)/);
      if(m)return {type:"inlineMath",raw:m[0],text:m[1]};
    },
    renderer(token){return '<span class="math-inline" data-tex="'+esc(token.text)+'"></span>';}
  },
  {
    name:"wikiLink",level:"inline",
    start(src){const at=src.indexOf("[[");return at<0?undefined:at;},
    tokenizer(src){const m=src.match(/^\[\[([^\]\n]+)\]\]/);if(m){const [target,...label]=m[1].split("|");return {type:"wikiLink",raw:m[0],target,label:label.join("|")||target};}},
    renderer(token){return '<a data-wiki="'+esc(token.target)+'" href="#">'+esc(token.label)+'</a>';}
  }
]});
function noteTitle(key, path, md="") {
  return md.match(/^#\s+(.+?)\s*$/m)?.[1] || fallbackTitles[key] || path.split("/").at(-1).replace(/\.md$/i,"").replace(/[_-]/g," ");
}
function relativeTarget(raw,path) {
  try {
    const u = new URL(raw,sourceURL(path));
    if(u.origin!==base.origin || !u.pathname.startsWith(base.pathname))return null;
    return {url:u,path:decodeURIComponent(u.pathname.slice(base.pathname.length)),anchor:decodeURIComponent(u.hash.slice(1))};
  } catch { return null; }
}
function unavailable(a,reason) {
  a.removeAttribute("href");a.classList.add("unavailable-link");a.title=reason;
}
function resolveLinks(path,key) {
  for(const a of article.querySelectorAll("a[href]")){
    const wiki=a.dataset.wiki,raw=a.getAttribute("href");
    if(wiki){
      const [target,anchor]=wiki.split("#");
      const matches=Object.entries(pages).filter(([,p])=>normal(p.replace(/\.md$/i,""))===normal(target.replace(/\.md$/i,""))||normal(p.split("/").at(-1).replace(/\.md$/i,""))===normal(target.replace(/\.md$/i,"")));
      if(!target)a.href=noteRoute(key,path,anchor?slug(anchor):"");
      else if(matches.length===1)a.href=noteRoute(matches[0][0],matches[0][1],anchor?slug(anchor):"");
      else unavailable(a,"Nota do Obsidian não encontrada ou ambígua");
      continue;
    }
    if(raw.startsWith("#")){
      let anchor;try{anchor=decodeURIComponent(raw.slice(1))}catch{anchor=raw.slice(1)}
      a.href=noteRoute(key,path,anchor?slug(anchor):"");continue;
    }
    if(raw===base.href||raw==="https://enthonyaraujo.github.io/control_systems/"){a.href="#inicio";continue;}
    const target=relativeTarget(raw,path);
    if(!target)continue;
    const rel=target.path.replace(/\/$/,"");
    const pageKey=keyByPath.get(rel)||keyByPath.get(rel+"/README.md");
    if(!rel)a.href="#inicio";
    else if(rel==="matlab/codigos"||rel==="matlab/lista_de_exercicios_controle")a.href=noteRoute("pratica",pages.pratica,rel.endsWith("codigos")?"scripts-introdutorios":"listas-de-exercicios");
    else if(rel.startsWith("obsidian/"))a.href=githubURL(rel,!rel.endsWith(".md"));
    else if(/\.(?:m|slx)$/i.test(rel))a.href=githubURL(rel);
    else if(pageKey)a.href=noteRoute(pageKey,pages[pageKey],target.anchor?slug(target.anchor):"");
    else if(validNote(rel))a.href=noteRoute("doc",rel,target.anchor?slug(target.anchor):"");
    else if(/\.(?:pdf|png|jpe?g|gif|webp|svg)$/i.test(rel))a.href=target.url.href;
    else a.href=githubURL(rel,target.path.endsWith("/")||!rel.split("/").at(-1).includes("."))+(target.anchor?"#"+encodeURIComponent(target.anchor):"");
  }
  for(const img of article.querySelectorAll("img[src]")){
    const target=relativeTarget(img.getAttribute("src"),path);
    if(target)img.src=target.url.href;
    const size=img.alt.match(/^(.*)\|(\d+)$/);
    if(size){img.alt=size[1].trim();img.width=Math.min(1600,Number(size[2]));}
    img.loading="lazy";img.decoding="async";
    if(target&&target.path.endsWith(".svg")){img.classList.add("tikz-image");img.parentElement.classList.add("figure-center");}
    if(img.closest("p")?.getAttribute("align")==="center")img.closest("p").classList.add("figure-center");
  }
}
function renderMath() {
  // Generated GitHub versions use fenced math blocks; MATLAB uses $$.
  for(const code of article.querySelectorAll("pre > code.language-math")){
    const div=document.createElement("div");
    div.className="math-display";div.dataset.tex=code.textContent.trim();code.parentElement.replaceWith(div);
  }
  for(const element of article.querySelectorAll("[data-tex]")){
    if(window.katex)katex.render(element.dataset.tex,element,{displayMode:element.classList.contains("math-display"),throwOnError:false,trust:false,strict:"warn"});
    else element.textContent=element.dataset.tex;
  }
}
function decorateCode(){
  for(const pre of [...article.querySelectorAll("pre")]){
    const code=pre.querySelector("code");if(!code)continue;
    if(code.classList.contains("language-mermaid")){
      const div=document.createElement("div");div.className="diagram";div.dataset.mermaid=code.textContent;
      const output=document.createElement("div");output.className="diagram-output";output.textContent="Renderizando diagrama…";
      div.append(output);pre.replaceWith(div);continue;
    }
    if(code.textContent.length>10000)pre.classList.add("long-code");
    const wrap=document.createElement("div");wrap.className="code-wrap";
    const button=document.createElement("button");button.type="button";button.textContent="Copiar";button.className="copy-code";
    const source=code.textContent;
    button.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(source);button.textContent="Copiado"}catch{button.textContent="Selecione o código"}
      setTimeout(()=>button.textContent="Copiar",1500);
    });
    pre.before(wrap);wrap.append(button,pre);
  }
}
function renderDiagrams(id){
  const version=++diagramVersion;
  diagramQueue=diagramQueue.catch(()=>{}).then(async()=>{
    if(id!==seq||version!==diagramVersion)return;
    const diagrams=[...article.querySelectorAll(".diagram[data-mermaid]")];
    if(!diagrams.length)return;
    if(window.mermaid)mermaid.initialize({startOnLoad:false,securityLevel:"strict",theme:document.documentElement.dataset.theme==="dark"?"dark":"neutral",flowchart:{htmlLabels:false}});
    let n=0;
    for(const diagram of diagrams){
      if(id!==seq||version!==diagramVersion)return;
      const output=diagram.querySelector(".diagram-output");
      try{
        if(!window.mermaid)throw Error("Renderizador indisponível");
        const {svg}=await mermaid.render("diagram-"+id+"-"+version+"-"+(++n),diagram.dataset.mermaid);
        if(id===seq&&version===diagramVersion)outPut(output,svg);
      }catch(error){
        output.replaceChildren();
        const msg=document.createElement("p");msg.textContent="Diagrama indisponível. Fonte Mermaid:";
        const pre=document.createElement("pre");pre.textContent=diagram.dataset.mermaid;
        output.append(msg,pre);console.warn("Diagrama não renderizado",error.message);
      }
    }
  });return diagramQueue;
}
function outPut(output,svg){
  output.innerHTML=DOMPurify.sanitize(svg,{USE_PROFILES:{svg:true,svgFilters:true,html:true}});
}
function headingText(h){
  const copy=h.cloneNode(true);
  for(const m of copy.querySelectorAll("[data-tex]"))m.replaceWith(document.createTextNode(m.dataset.tex));
  return copy.textContent.trim();
}
function setHeadings(key,path){
  const used=new Map();toc.replaceChildren();$("#mobile-toc-links").replaceChildren();
  for(const h of article.querySelectorAll("h1,h2,h3,h4,h5,h6")){
    const label=headingText(h),s=slug(label),n=used.get(s)||0;used.set(s,n+1);h.id=n?s+"-"+n:s;
    if(["H2","H3","H4"].includes(h.tagName)){
      const link=document.createElement("a");link.href=noteRoute(key,path,h.id);link.textContent=label;link.className="toc-"+h.tagName.toLowerCase();
      toc.append(link);$("#mobile-toc-links").append(link.cloneNode(true));
    }
  }
  mobileTOC.hidden=!toc.children.length;mobileTOC.open=false;
}
$("#mobile-toc-links").addEventListener("click",event=>{if(event.target.closest("a"))mobileTOC.open=false});
function scrollToAnchor(anchor){if(anchor)document.getElementById(anchor)?.scrollIntoView();else window.scrollTo(0,0)}
async function load(){
  const {key,path,anchor}=route();
  if(current?.path===path&&article.querySelector("h1")){scrollToAnchor(anchor);return}
  const id=++seq;current=null;
  for(const a of document.querySelectorAll("#navigation a")){
    if(a.hash==="#"+key){a.setAttribute("aria-current","page");const parent=a.closest("details");if(parent)parent.open=true;}
    else a.removeAttribute("aria-current");
  }
  article.setAttribute("aria-busy","true");article.textContent="Carregando…";toc.replaceChildren();mobileTOC.hidden=true;
  $("#source-bar").hidden=true;
  try{
    const md=await getSource(path);if(id!==seq)return;
    $("#source-link").href=githubURL(path);$("#source-bar").hidden=false;
    const original=$("#obsidian-link"),editable=/^controle-I{1,2}\/Unidade-\d+\.md$/.test(path);
    original.hidden=!editable;if(editable)original.href=githubURL("obsidian/"+path);
    if(!window.marked||!window.DOMPurify){
      const h=document.createElement("h1");h.textContent=noteTitle(key,path,md);
      const warning=document.createElement("p");warning.textContent="As bibliotecas de renderização não foram carregadas. O Markdown original está disponível abaixo.";
      const pre=document.createElement("pre");pre.textContent=md;article.replaceChildren(h,warning,pre);
    }else{
      article.innerHTML=DOMPurify.sanitize(marked.parse(md),{ADD_ATTR:["data-tex","data-wiki"],FORBID_TAGS:["iframe","script","form","object","embed"],FORBID_ATTR:["style"]});
      if(!article.querySelector("h1")){const h=document.createElement("h1");h.textContent=noteTitle(key,path,md);article.prepend(h);}
      resolveLinks(path,key);renderMath();decorateCode();
      for(const table of article.querySelectorAll("table")){
        const wrap=document.createElement("div");wrap.className="table-wrap";wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Tabela de dados");table.before(wrap);wrap.append(table);
      }
      setHeadings(key,path);
    }
    current={key,path};article.setAttribute("aria-busy","false");
    document.title=noteTitle(key,path,md)+" | Sistemas de Controle";scrollToAnchor(anchor);
    await renderDiagrams(id);
    if(id===seq&&anchor&&route().anchor===anchor)scrollToAnchor(anchor);
  }catch(error){
    if(id!==seq)return;
    article.setAttribute("aria-busy","false");article.textContent="Não foi possível carregar o material. Consulte o arquivo original no GitHub.";
    const link=document.createElement("a");link.href=githubURL(path);link.textContent=" Abrir Markdown";article.append(link);console.error(error);
  }
}

const dialog=$("#search-dialog"),searchInput=$("#search-input"),searchResults=$("#search-results");
function openSearch(){if(!dialog.open){dialog.showModal();searchInput.focus();searchInput.select();}}
$("#search-toggle").addEventListener("click",openSearch);
$("#search-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch()}});
async function buildSearch(){
  return (await Promise.all(Object.entries(pages).map(async([key,path])=>{
    try{
      const md=await getSource(path), title=noteTitle(key,path,md);
      const result=[{key,path,title,heading:title,anchor:"",text:"",rank:3}];
      let heading=title,anchor="",fenced=false,searchable=false;const used=new Map();
      for(const line of md.split(/\r?\n/)){
        if(/^\s*```/.test(line)){fenced=!fenced;searchable=fenced&&/^\s*```text\s*$/.test(line);continue;}
        if(fenced&&!searchable)continue;
        const h=line.match(/^#{1,6}\s+(.+)/);
        if(h){heading=h[1].replace(/[*_`]/g,"");const s=slug(heading),n=used.get(s)||0;used.set(s,n+1);anchor=n?s+"-"+n:s;result.push({key,path,title,heading,anchor,text:"",rank:2});}
        else if(line.trim().length>15)result.push({key,path,title,heading,anchor,text:line.trim(),rank:1});
      }return result;
    }catch{return []}
  }))).flat();
}
searchInput.addEventListener("input",async()=>{
  const query=normal(searchInput.value.trim()),id=++searchSeq;
  if(!query){searchResults.textContent="Digite um termo para começar.";return}
  searchResults.textContent="Buscando…";searchPromise||=buildSearch();
  const words=query.split(/\s+/),index=await searchPromise;if(id!==searchSeq)return;
  const items=index.filter(x=>words.every(w=>normal(x.title+" "+x.heading+" "+x.text).includes(w))).sort((a,b)=>b.rank-a.rank);
  const added=new Set();searchResults.replaceChildren();
  for(const x of items){
    const k=x.key+"/"+x.anchor;if(added.has(k))continue;added.add(k);
    const a=document.createElement("a");a.className="search-result";a.href=noteRoute(x.key,x.path,x.anchor);
    const small=document.createElement("small");small.textContent=x.title;
    const strong=document.createElement("strong");strong.textContent=x.heading;
    const text=document.createElement("span");text.textContent=x.text.slice(0,150);
    a.append(small,strong,text);searchResults.append(a);if(added.size===20)break;
  }
  if(!added.size)searchResults.textContent="Nenhum resultado encontrado.";
});
searchResults.addEventListener("click",e=>{if(e.target.closest("a"))dialog.close()});
searchInput.addEventListener("keydown",e=>{if(e.key==="Enter"){const first=searchResults.querySelector("a");if(first){e.preventDefault();first.click()}}});
window.addEventListener("hashchange",load);load();
