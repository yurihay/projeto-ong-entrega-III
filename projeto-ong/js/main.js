
function isInternalLink(a){
  const url = new URL(a.href, location.origin);
  return url.origin === location.origin;
}
async function fetchMain(url){
  const res = await fetch(url, { cache: "no-cache" });
  const html = await res.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.querySelector("main.container") || doc.querySelector("main");
}
function updateAriaCurrent(pathname){
  document.querySelectorAll('.navbar a[aria-current="page"]').forEach(a => a.removeAttribute("aria-current"));
  const link = Array.from(document.querySelectorAll(".navbar a")).find(a => a.getAttribute("href") === pathname);
  if (link) link.setAttribute("aria-current", "page");
}
async function navigateTo(path){
  const mainNew = await fetchMain(path);
  if(!mainNew) return;
  const mainCurrent = document.querySelector("main.container") || document.querySelector("main");
  mainCurrent.replaceWith(mainNew);
  history.pushState({ path }, "", path);
  updateAriaCurrent(path.replace(location.origin,""));
  await initIfFormExists();
}
function interceptNav(){
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (!isInternalLink(a)) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    e.preventDefault();
    navigateTo(href);
  });
  window.addEventListener("popstate", (e)=>{
    const path = location.pathname.replace(location.origin,"");
    navigateTo(path);
  });
}

async function initIfFormExists(){
  try{
    const form = document.querySelector("form");
    if(form){
      const mod = await import("./formValidation.js");
      mod.initFormValidation();
    }
  }catch(e){ console.warn("initIfFormExists falhou:", e); }
}

async function boot(){
  interceptNav();
  await initIfFormExists();
}
boot();
