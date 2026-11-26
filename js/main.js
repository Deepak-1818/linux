document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.getElementById("themeToggle");
 const saved=localStorage.getItem("linuxhub-theme");
 if(saved==="light")document.body.classList.add("light");
 if(toggle){toggle.textContent=document.body.classList.contains("light")?"☾":"☼";toggle.addEventListener("click",()=>{document.body.classList.toggle("light");const light=document.body.classList.contains("light");toggle.textContent=light?"☾":"☼";localStorage.setItem("linuxhub-theme",light?"light":"dark")})}
 const menu=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
 if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
 document.querySelectorAll(".copy-code").forEach(btn=>btn.addEventListener("click",()=>{const code=btn.parentElement.querySelector("code");if(!code)return;navigator.clipboard?.writeText(code.innerText).then(()=>{btn.textContent="Copied!";setTimeout(()=>btn.textContent="Copy",1200)}).catch(()=>btn.textContent="Select manually")}));
});