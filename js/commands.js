const linuxCommands = [
 {name:"pwd",category:"Navigation",description:"Print the full path of your current working directory.",example:"pwd",output:"/home/alex"},
 {name:"ls",category:"Navigation",description:"List files and directories in the current location.",example:"ls -la",output:"Lists hidden files with details, permissions, and ownership."},
 {name:"cd",category:"Navigation",description:"Change your current working directory.",example:"cd Documents",output:"Moves into the Documents directory."},
 {name:"mkdir",category:"Files",description:"Create a new directory.",example:"mkdir projects",output:"Creates a directory named projects."},
 {name:"touch",category:"Files",description:"Create an empty file or update its timestamp.",example:"touch notes.txt",output:"Creates notes.txt if it does not exist."},
 {name:"cp",category:"Files",description:"Copy files or directories.",example:"cp notes.txt backup.txt",output:"Copies notes.txt to backup.txt."},
 {name:"mv",category:"Files",description:"Move or rename files and directories.",example:"mv old.txt new.txt",output:"Renames old.txt to new.txt."},
 {name:"rm",category:"Files",description:"Remove files. Use with care because removal may be difficult to undo.",example:"rm draft.txt",output:"Removes draft.txt. Check the path before running."},
 {name:"cat",category:"Files",description:"Display or combine file contents.",example:"cat notes.txt",output:"Prints the contents of notes.txt."},
 {name:"grep",category:"Search",description:"Search text for lines matching a pattern.",example:"grep \"error\" app.log",output:"Prints lines containing the word error."},
 {name:"find",category:"Search",description:"Search for files and directories by name or other conditions.",example:"find . -name \"*.txt\"",output:"Finds text files below the current directory."},
 {name:"chmod",category:"Permissions",description:"Change file or directory permission bits.",example:"chmod 644 notes.txt",output:"Owner can read/write; group and others can read."},
 {name:"chown",category:"Permissions",description:"Change the owner and/or group of a file.",example:"sudo chown alex:staff notes.txt",output:"Sets owner to alex and group to staff, if they exist."},
 {name:"ps",category:"System",description:"Report a snapshot of current processes.",example:"ps aux",output:"Displays running processes and related details."},
 {name:"top",category:"System",description:"Show a live, interactive view of processes and resource use.",example:"top",output:"Opens an interactive process monitor."},
 {name:"df",category:"System",description:"Report available and used filesystem disk space.",example:"df -h",output:"Displays disk usage in human-readable units."},
 {name:"du",category:"System",description:"Estimate file and directory space usage.",example:"du -sh Downloads",output:"Shows the total size of Downloads."},
 {name:"ping",category:"Network",description:"Test whether a host can be reached over a network.",example:"ping -c 4 example.com",output:"Sends four test packets and reports replies, if any."},
 {name:"ip",category:"Network",description:"Show or manage routing, network devices, and addresses.",example:"ip addr",output:"Displays network interfaces and assigned addresses."},
 {name:"ss",category:"Network",description:"Investigate sockets and network connections.",example:"ss -tuln",output:"Lists listening TCP and UDP sockets numerically."},
 {name:"ssh",category:"Network",description:"Connect securely to a remote computer.",example:"ssh user@server.example",output:"Starts an encrypted remote login session if authorized."},
 {name:"tar",category:"Files",description:"Create, inspect, or extract archive files.",example:"tar -czf backup.tar.gz folder/",output:"Creates a compressed archive named backup.tar.gz."},
 {name:"whoami",category:"System",description:"Print the effective username of the current user.",example:"whoami",output:"alex"}
];

function commandCard(item){
 const safe = item.example.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 return `<article class="command-card"><div class="command-card-head"><code>${item.name}</code><span class="category-tag">${item.category}</span></div><p>${item.description}</p><div class="code-row"><code>${safe}</code><button class="copy-btn" data-copy="${safe.replace(/"/g,"&quot;")}">Copy</button></div></article>`;
}
function renderCommandCards(target, items){ if(target) target.innerHTML=items.map(commandCard).join(""); }
document.addEventListener("click",e=>{
 const btn=e.target.closest("[data-copy]");
 if(btn){const text=btn.getAttribute("data-copy");if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>{btn.textContent="Copied!";setTimeout(()=>btn.textContent="Copy",1200)}).catch(()=>{btn.textContent="Select manually"})}else{btn.textContent="Copy unavailable"}}
});
document.addEventListener("DOMContentLoaded",()=>{
 renderCommandCards(document.getElementById("featuredCommands"),linuxCommands.slice(0,6));
 const library=document.getElementById("commandLibrary"),search=document.getElementById("commandSearch"),filter=document.getElementById("categoryFilter"),empty=document.getElementById("noCommands");
 function update(){if(!library)return;const q=(search.value||"").toLowerCase();const cat=filter.value;const results=linuxCommands.filter(c=>(cat==="all"||c.category===cat)&&[c.name,c.description,c.example,c.category].join(" ").toLowerCase().includes(q));renderCommandCards(library,results);empty.hidden=results.length>0}
 if(library){search.addEventListener("input",update);filter.addEventListener("change",update);update()}
 const homeSearch=document.getElementById("homeSearch"),homeBtn=document.getElementById("homeSearchBtn"),homeResults=document.getElementById("homeSearchResults");
 function searchHome(){if(!homeSearch||!homeResults)return;const q=homeSearch.value.trim().toLowerCase();if(!q){homeResults.textContent="Enter a command or topic to search.";return}const hits=linuxCommands.filter(c=>(c.name+" "+c.description+" "+c.category).toLowerCase().includes(q)).slice(0,4);homeResults.innerHTML=hits.length?hits.map(c=>`<div><code>${c.name}</code> — ${c.description}</div>`).join(""):"No matching command found. Try the command library."}
 if(homeBtn)homeBtn.addEventListener("click",searchHome);if(homeSearch)homeSearch.addEventListener("keydown",e=>{if(e.key==="Enter")searchHome()});
});