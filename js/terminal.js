document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("terminalForm"),input=document.getElementById("terminalCommand"),out=document.getElementById("terminalOutput"),clear=document.getElementById("clearTerminal");
 if(!form||!input||!out)return;
 const simulated={
  help:"Available commands: help, pwd, ls, whoami, date, uname, echo, clear",
  pwd:"/home/visitor",
  ls:"Desktop  Documents  Downloads  Pictures  projects",
  whoami:"visitor",
  date:"Thu Nov 26 2026 (sample output)",
  uname:"Linux linuxhub 6.8.0-learning x86_64",
 };
 function line(text,cls=""){const p=document.createElement("p");p.textContent=text;if(cls)p.className=cls;out.appendChild(p);out.scrollTop=out.scrollHeight}
 form.addEventListener("submit",e=>{
  e.preventDefault();const raw=input.value.trim();if(!raw)return;
  line("visitor@linuxhub:~$ "+raw,"terminal-command");const parts=raw.match(/(?:[^\s"]+|"[^"]*")+/g)||[];const cmd=parts[0];
  if(cmd==="clear"){out.innerHTML="";input.value="";return}
  if(cmd==="echo"){line(parts.slice(1).join(" ").replace(/^"|"$/g,""));}else if(simulated[cmd]){line(simulated[cmd]);}
  else if(["rm","sudo","chmod","chown","apt","kill","shutdown","reboot","mkfs"].includes(cmd)){line("This practice terminal does not execute system-changing commands. Try help instead.","terminal-muted")}
  else{line("Command not found in this simulator. Type help to see available examples.","terminal-muted")}
  input.value="";
 });
 if(clear)clear.addEventListener("click",()=>{out.innerHTML='<p class="terminal-muted">Terminal cleared. Type <code>help</code> to see available commands.</p>';input.focus()});
});