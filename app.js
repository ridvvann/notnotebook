"use strict";
/* NOTNotebook — free block-based workspace by Ridvvann Abdi */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const now=()=>Date.now();
const fmtDate=t=>new Date(t).toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
const fmtEdited=t=>{const d=Date.now()-t;if(d<60000)return"Edited just now";if(d<3600000)return`Edited ${Math.floor(d/60000)}m ago`;if(d<86400000)return`Edited ${Math.floor(d/3600000)}h ago`;return"Edited "+fmtDate(t);};

const BLOCK_TYPES=[
 {type:"text",label:"Text",desc:"Just start writing with plain text.",icon:"T"},
 {type:"h1",label:"Heading 1",desc:"Big section heading.",icon:"H1"},
 {type:"h2",label:"Heading 2",desc:"Medium section heading.",icon:"H2"},
 {type:"h3",label:"Heading 3",desc:"Small section heading.",icon:"H3"},
 {type:"bulleted",label:"Bulleted list",desc:"Create a simple bulleted list.",icon:"•"},
 {type:"numbered",label:"Numbered list",desc:"Create a list with numbering.",icon:"1."},
 {type:"todo",label:"To-do list",desc:"Track tasks with a checkbox.",icon:"☑"},
 {type:"quote",label:"Quote",desc:"Capture a quote.",icon:"❝"},
 {type:"callout",label:"Callout",desc:"Make writing stand out.",icon:"💡"},
 {type:"toggle",label:"Toggle list",desc:"Hide and show child content.",icon:"▶"},
 {type:"code",label:"Code",desc:"Capture a code snippet.",icon:"</>"},
 {type:"divider",label:"Divider",desc:"Visually divide blocks.",icon:"—"},
];
const STATUSES=["Not started","In progress","Done"];
const PRIORITIES=["Low","Medium","High"];
const PAGE_STATUSES=["Draft","In progress","Review","Done"];
const EMOJIS=["📄","📝","🚀","💡","📚","🎯","💼","🧠","📅","✅","🔥","⭐","🎨","💻","📊","🧪","🌱","🏠","✈️","💰","❤️","🎵","🏋️","🍳","🐾","🌍","🔖","📌","🗂️","📈","🤖","✨"];
const COVERS=[
 {name:"Sunset",css:"linear-gradient(120deg,#f6d365,#fda085)"},
 {name:"Ocean",css:"linear-gradient(120deg,#2193b0,#6dd5ed)"},
 {name:"Forest",css:"linear-gradient(120deg,#134e5e,#71b280)"},
 {name:"Berry",css:"linear-gradient(120deg,#8e2de2,#ff6a00)"},
 {name:"Rose",css:"linear-gradient(120deg,#ee9ca7,#ffdde1)"},
 {name:"Slate",css:"linear-gradient(120deg,#232526,#414345)"},
 {name:"Lemon",css:"linear-gradient(120deg,#f7971e,#ffd200)"},
 {name:"Mint",css:"linear-gradient(120deg,#11998e,#38ef7d)"},
 {name:"Indigo",css:"linear-gradient(120deg,#3a1c71,#d76d77,#ffaf7b)"},
 {name:"Sky",css:"linear-gradient(120deg,#56ccf2,#2f80ed)"},
 {name:"Peach",css:"linear-gradient(120deg,#ffecd2,#fcb69f)"},
 {name:"Mono",css:"linear-gradient(120deg,#e0e0e0,#9e9e9e)"},
];
const pillClass=v=>({"Not started":"gray","Draft":"gray","In progress":"blue","Review":"purple","Done":"green","Low":"gray","Medium":"orange","High":"red"}[v]||"gray");

function blk(type,text="",extra={}){return{id:uid(),type,text,checked:false,open:true,child:"",...extra};}
function seedState(){
  const t=now();
  const mk=(title,icon,blocks,extra={})=>({id:uid(),title,icon,cover:null,favorite:false,parentId:null,status:"In progress",tags:[],created:t,updated:t,deleted:false,blocks,isDatabase:false,rows:[],dbView:"table",...extra});
  const getting=mk("Getting Started","🚀",[
    blk("callout","Welcome to NOTNotebook — your free block-based workspace. Everything here is editable. Click anywhere and start typing."),
    blk("h1","The basics"),
    blk("text","Every line is a block. Press Enter to create a new one, and type / to open the command menu with every block type."),
    blk("h2","Try these shortcuts"),
    blk("bulleted","Type # then space for a heading, - for a bullet, [] for a to-do, > for a quote"),
    blk("bulleted","Press Ctrl+K (or Cmd+K) to search across every page"),
    blk("bulleted","Hover a block to drag it, duplicate it, or turn it into something else"),
    blk("todo","Click this checkbox — it works",{checked:true}),
    blk("todo","Create your first page with the New page button"),
    blk("toggle","What is a toggle block?",{child:"A toggle hides child content until you open it. Great for FAQs, meeting details, and keeping long pages tidy."}),
    blk("quote","The best workspace is the one you actually open every day."),
    blk("h2","Pages, databases, templates"),
    blk("text","Use the sidebar to nest pages inside pages, star favorites, and restore anything from Trash. Open the Tasks database to see Table and Board views, or start from a Template in the sidebar."),
    blk("code","// NOTNotebook stores everything locally in your browser\nconst workspace = { pages: [], databases: [], yours: true };"),
    blk("divider"),
    blk("text","Built by Ridvvann Abdi — Full-Stack Web Developer & Certified AI Engineer."),
  ],{favorite:true,cover:1,tags:["guide","start-here"],status:"Done"});
  const project=mk("Project Plan","🎯",[
    blk("h1","Launch plan"),
    blk("text","Goal: ship the new platform, gather feedback, and iterate in public."),
    blk("h2","Milestones"),
    blk("todo","Finalize scope and design direction",{checked:true}),
    blk("todo","Build the core experience",{checked:true}),
    blk("todo","Publish and share with early users"),
    blk("todo","Collect feedback and plan v2"),
    blk("h2","Notes"),
    blk("callout","Keep scope tight. A small thing that works beats a big thing that almost works."),
    blk("bulleted","Owner: Ridvvann"),
    blk("bulleted","Review cadence: weekly"),
  ],{favorite:true,cover:3,tags:["work","planning"]});
  const meeting=mk("Meeting Notes","📝",[
    blk("h2","Attendees"),
    blk("bulleted","Ridvvann — lead"),
    blk("bulleted","Team — updates and blockers"),
    blk("h2","Discussion"),
    blk("text","Reviewed progress, priorities for the week, and open questions."),
    blk("h2","Action items"),
    blk("todo","Send summary to the team"),
    blk("todo","Book the follow-up session"),
  ],{tags:["meetings"]});
  const ideas=mk("Ideas","💡",[
    blk("text","A running list of ideas worth exploring."),
    blk("bulleted","AI tools for small businesses"),
    blk("bulleted","A portfolio that updates itself from GitHub"),
    blk("bulleted","Weekly build-in-public posts"),
  ],{parentId:project.id,tags:["ideas"]});
  const tasks=mk("Tasks","✅",[],{isDatabase:true,favorite:true,tags:["tasks","database"],rows:[
    {id:uid(),title:"Design the landing page",status:"Done",priority:"High"},
    {id:uid(),title:"Build the block editor",status:"Done",priority:"High"},
    {id:uid(),title:"Add board view with drag & drop",status:"In progress",priority:"Medium"},
    {id:uid(),title:"Write launch post",status:"Not started",priority:"Medium"},
    {id:uid(),title:"Collect user feedback",status:"Not started",priority:"Low"},
    {id:uid(),title:"Plan the next platform",status:"In progress",priority:"High"},
  ]});
  const journal=mk("Weekly Journal","🌱",[
    blk("h2","This week"),
    blk("text","Shipped new platforms, cleaned up the GitHub profile, and kept building."),
    blk("h2","Next week"),
    blk("todo","Review goals"),
    blk("todo","Plan one deep-work block per day"),
  ],{tags:["personal"]});
  const pages={};[getting,project,meeting,ideas,tasks,journal].forEach(p=>pages[p.id]=p);
  return{theme:"light",pages,order:[getting.id,project.id,tasks.id,meeting.id,journal.id,ideas.id],currentId:getting.id,expanded:{[project.id]:true},inboxRead:false};
}

const LS_KEY="notnotebook-workspace-v1";
let state;
try{const raw=localStorage.getItem(LS_KEY);state=raw?JSON.parse(raw):seedState();if(!state.pages||!state.currentId)state=seedState();}
catch(e){state=seedState();}
let saveTimer=null;
function save(){clearTimeout(saveTimer);saveTimer=setTimeout(()=>{try{localStorage.setItem(LS_KEY,JSON.stringify(state));}catch(e){toast("Storage full — export important pages.");}},120);}
function page(){return state.pages[state.currentId];}
function touch(p){p.updated=now();}
let toastTimer=null;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.remove("hidden");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.add("hidden"),2400);}
function childrenOf(id){return state.order.map(i=>state.pages[i]).filter(p=>p&&!p.deleted&&p.parentId===id);}
function ancestors(p){const chain=[];let cur=p;while(cur&&cur.parentId){cur=state.pages[cur.parentId];if(cur)chain.unshift(cur);}return chain;}

/* ---------- Rendering: sidebar ---------- */
function treeRow(p,depth){
  const kids=childrenOf(p.id), open=!!state.expanded[p.id];
  const row=document.createElement("div");
  row.className="tree-row"+(p.id===state.currentId?" active":"");
  row.style.paddingLeft=(4+depth*16)+"px";row.setAttribute("role","treeitem");
  row.innerHTML=`<button class="tree-toggle ${kids.length?(open?"open":""):"leaf"}" aria-label="Toggle subpages">▶</button>
    <span class="tree-icon">${esc(p.icon||"📄")}</span><span class="tree-title">${esc(p.title||"Untitled")}</span>
    <span class="tree-actions"><button data-act="add" title="Add subpage" aria-label="Add subpage">+</button><button data-act="del" title="Move to Trash" aria-label="Move to Trash">•••</button></span>`;
  row.querySelector(".tree-toggle").onclick=e=>{e.stopPropagation();state.expanded[p.id]=!open;save();renderSidebar();};
  row.querySelector('[data-act="add"]').onclick=e=>{e.stopPropagation();createPage(p.id);};
  row.querySelector('[data-act="del"]').onclick=e=>{e.stopPropagation();if(confirm(`Move “${p.title||"Untitled"}” to Trash?`))deletePage(p.id);};
  row.onclick=()=>openPage(p.id);
  const wrap=document.createElement("div");wrap.appendChild(row);
  if(open)kids.forEach(k=>wrap.appendChild(treeRow(k,depth+1)));
  return wrap;
}
function renderSidebar(){
  const favs=state.order.map(i=>state.pages[i]).filter(p=>p&&!p.deleted&&p.favorite);
  $("#favSection").style.display=favs.length?"":"none";
  const fl=$("#favList");fl.innerHTML="";
  favs.forEach(p=>{
    const r=document.createElement("div");r.className="tree-row"+(p.id===state.currentId?" active":"");
    r.innerHTML=`<span class="tree-toggle leaf">▶</span><span class="tree-icon">${esc(p.icon||"📄")}</span><span class="tree-title">${esc(p.title||"Untitled")}</span><span class="tree-actions"><button data-act="add" title="Add subpage" aria-label="Add subpage">+</button><button data-act="del" title="Move to Trash" aria-label="Move to Trash">•••</button></span>`;
    r.querySelector('[data-act="add"]').onclick=e=>{e.stopPropagation();createPage(p.id);};
    r.querySelector('[data-act="del"]').onclick=e=>{e.stopPropagation();if(confirm(`Move “${p.title||"Untitled"}” to Trash?`))deletePage(p.id);};
    r.onclick=()=>openPage(p.id);fl.appendChild(r);
  });
  const tree=$("#pageTree");tree.innerHTML="";
  childrenOf(null).forEach(p=>tree.appendChild(treeRow(p,0)));
  const trashCount=Object.values(state.pages).filter(p=>p.deleted).length;
  const tb=$("#trashBadge");tb.textContent=trashCount;tb.classList.toggle("hidden",!trashCount);
  $("#inboxBadge").style.display=state.inboxRead?"none":"";
}
function openPage(id){
  if(!state.pages[id]||state.pages[id].deleted)return;
  state.currentId=id;dbFilter="All";dbSort="none";dbQuery="";save();renderAll();
  if(window.innerWidth<=860)closeSidebarMobile();
  $("#pageScroll").scrollTop=0;
}

/* ---------- Rendering: page head ---------- */
function renderHead(){
  const p=page();if(!p)return;
  const bc=$("#breadcrumb");bc.innerHTML="";
  ancestors(p).forEach(a=>{
    const b=document.createElement("button");b.textContent=`${a.icon||"📄"} ${a.title||"Untitled"}`;b.onclick=()=>openPage(a.id);
    bc.append(b,Object.assign(document.createElement("span"),{className:"sep",textContent:"/"}));
  });
  const cur=document.createElement("button");cur.textContent=`${p.icon||"📄"} ${p.title||"Untitled"}`;bc.appendChild(cur);
  $("#editedLabel").textContent=fmtEdited(p.updated);
  const fav=$("#favBtn");fav.textContent=p.favorite?"★":"☆";fav.classList.toggle("on",p.favorite);
  const cover=$("#cover");
  if(p.cover!==null&&COVERS[p.cover]){cover.classList.remove("hidden");cover.style.background=COVERS[p.cover].css;cover.style.backgroundPosition=coverPos;$("#page").classList.add("has-cover");}
  else{cover.classList.add("hidden");$("#page").classList.remove("has-cover");}
  $("#pageIcon").textContent=p.icon||"📄";
  const title=$("#pageTitle");if(document.activeElement!==title)title.textContent=p.title;
  document.title=`${p.icon||""} ${p.title||"Untitled"} — NOTNotebook`;
  renderProperties();
}
function renderProperties(){
  const p=page(),wrap=$("#properties");wrap.innerHTML="";
  const row=(key,html)=>{const d=document.createElement("div");d.className="prop-row";d.innerHTML=`<span class="prop-key">${key}</span>`;const c=document.createElement("span");c.innerHTML=html;d.appendChild(c);wrap.appendChild(d);return c;};
  const statusCell=row("<span class=\"pk\">◉</span>Status",`<span class="pill ${pillClass(p.status)}">${esc(p.status)}</span>`);
  const sel=document.createElement("select");sel.setAttribute("aria-label","Page status");
  PAGE_STATUSES.forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;o.selected=s===p.status;sel.appendChild(o);});
  sel.onchange=()=>{p.status=sel.value;touch(p);save();renderHead();};
  statusCell.appendChild(sel);
  const tagCell=row("<span class=\"pk\">◇</span>Tags","");
  p.tags.forEach((t,i)=>{
    const chip=document.createElement("span");chip.className="tag-chip";chip.innerHTML=`${esc(t)}<button aria-label="Remove tag ${esc(t)}">✕</button>`;
    chip.querySelector("button").onclick=()=>{p.tags.splice(i,1);touch(p);save();renderHead();};
    tagCell.appendChild(chip);
  });
  const tagInput=document.createElement("input");tagInput.id="tagInput";tagInput.placeholder="Add tag + Enter";tagInput.setAttribute("aria-label","Add tag");
  tagInput.onkeydown=e=>{if(e.key==="Enter"&&tagInput.value.trim()){p.tags.push(tagInput.value.trim());touch(p);save();renderHead();const n=$("#tagInput");if(n)n.focus();}};
  tagCell.appendChild(tagInput);
  row("<span class=\"pk\">◷</span>Created",esc(fmtDate(p.created)));
  row("<span class=\"pk\">✎</span>Last edited",esc(fmtDate(p.updated)));
}
function updateWordCount(){
  const p=page();let words=0;
  if(p.isDatabase)words=p.rows.reduce((n,r)=>n+r.title.split(/\s+/).filter(Boolean).length,0);
  else words=p.blocks.reduce((n,b)=>n+(b.text+" "+(b.child||"")).split(/\s+/).filter(Boolean).length,0);
  $("#wordCount").textContent=words+" words";
}

/* ---------- Block editor ---------- */
let coverPos="center";
let slashState=null; // {blockId, index, items}
let dragBlockId=null;
function placeholderFor(b,idx){
  if(b.type==="h1")return"Heading 1";if(b.type==="h2")return"Heading 2";if(b.type==="h3")return"Heading 3";
  if(b.type==="todo")return"To-do";if(b.type==="quote")return"Empty quote";if(b.type==="code")return"Type code…";
  if(b.type==="toggle")return"Toggle";if(b.type==="callout")return"Callout text";
  return "Type '/' for commands";
}
function focusBlock(id,atEnd=true){
  const el=document.querySelector(`[data-block-text="${id}"]`);if(!el)return;
  el.focus();
  const sel=getSelection(),range=document.createRange();
  range.selectNodeContents(el);range.collapse(!atEnd);sel.removeAllRanges();sel.addRange(range);
}
function renderBlocks(){
  const p=page(),wrap=$("#blocks");wrap.innerHTML="";
  $("#database").innerHTML="";$("#addBlockBtn").style.display=p.isDatabase?"none":"";
  if(p.isDatabase){renderDatabase();updateWordCount();return;}
  let num=0;
  p.blocks.forEach((b,idx)=>{
    if(b.type==="numbered")num++;else num=0;
    const el=document.createElement("div");
    el.className=`block b-${b.type}`+(b.type==="todo"&&b.checked?" done":"");
    el.dataset.blockId=b.id;
    const gutter=document.createElement("div");gutter.className="block-gutter";
    gutter.innerHTML=`<button class="block-add" title="Add block below" aria-label="Add block below">＋</button><button class="block-handle" title="Drag to reorder · click for menu" aria-label="Block menu" draggable="true">⠿</button>`;
    gutter.querySelector(".block-add").onclick=()=>{const nb=blk("text");p.blocks.splice(idx+1,0,nb);touch(p);save();renderBlocks();focusBlock(nb.id);};
    const handle=gutter.querySelector(".block-handle");
    handle.onclick=e=>{e.stopPropagation();openBlockMenu(b.id,handle);};
    handle.ondragstart=e=>{dragBlockId=b.id;e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",b.id);}catch(err){}};
    el.appendChild(gutter);
    el.ondragover=e=>{if(dragBlockId&&dragBlockId!==b.id){e.preventDefault();el.classList.add("drag-over");}};
    el.ondragleave=()=>el.classList.remove("drag-over");
    el.ondrop=e=>{e.preventDefault();el.classList.remove("drag-over");if(!dragBlockId||dragBlockId===b.id)return;
      const from=p.blocks.findIndex(x=>x.id===dragBlockId),to=p.blocks.findIndex(x=>x.id===b.id);
      const[moved]=p.blocks.splice(from,1);p.blocks.splice(to,0,moved);dragBlockId=null;touch(p);save();renderBlocks();};
    const body=document.createElement("div");body.className="block-body";
    if(b.type==="divider"){body.innerHTML="<hr>";el.appendChild(body);wrap.appendChild(el);return;}
    if(b.type==="bulleted"){const m=document.createElement("span");m.className="list-marker";m.textContent="•";el.appendChild(m);}
    if(b.type==="numbered"){const m=document.createElement("span");m.className="list-marker";m.textContent=num+".";el.appendChild(m);}
    if(b.type==="todo"){
      const c=document.createElement("span");c.className="todo-check";
      const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!b.checked;cb.setAttribute("aria-label","Toggle to-do");
      cb.onchange=()=>{b.checked=cb.checked;touch(p);save();renderBlocks();};
      c.appendChild(cb);el.appendChild(c);
    }
    if(b.type==="toggle"){
      const a=document.createElement("button");a.className="toggle-arrow"+(b.open?" open":"");a.textContent="▶";a.setAttribute("aria-label","Toggle open");
      a.onclick=()=>{b.open=!b.open;save();renderBlocks();};el.appendChild(a);
    }
    if(b.type==="callout"){const i=document.createElement("span");i.className="callout-icon";i.textContent="💡";body.appendChild(i);}
    if(b.type==="code"){const l=document.createElement("span");l.className="code-lang";l.textContent="code";body.appendChild(l);}
    const text=document.createElement("div");
    text.className="block-text";text.contentEditable="true";text.spellcheck=b.type!=="code";
    text.dataset.blockText=b.id;text.dataset.placeholder=placeholderFor(b,idx);
    text.textContent=b.text;
    text.addEventListener("input",()=>onBlockInput(b,text));
    text.addEventListener("keydown",e=>onBlockKey(e,b,text,idx));
    text.addEventListener("paste",e=>{e.preventDefault();const t=(e.clipboardData||window.clipboardData).getData("text");document.execCommand("insertText",false,t);});
    body.appendChild(text);
    if(b.type==="toggle"&&b.open){
      const child=document.createElement("div");child.className="toggle-child";child.contentEditable="true";
      child.dataset.toggleChild=b.id;child.textContent=b.child||"";
      child.addEventListener("input",()=>{b.child=child.textContent;touch(p);save();updateWordCount();});
      child.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();const nb=blk("text");const i=p.blocks.findIndex(x=>x.id===b.id);p.blocks.splice(i+1,0,nb);touch(p);save();renderBlocks();focusBlock(nb.id);}});
      body.appendChild(child);
    }
    el.appendChild(body);wrap.appendChild(el);
  });
  updateWordCount();
}
const MD_SHORTCUTS=[["### ","h3"],["## ","h2"],["# ","h1"],["- ","bulleted"],["* ","bulleted"],["[] ","todo"],["[ ] ","todo"],["> ","quote"],["1. ","numbered"]];
function onBlockInput(b,el){
  const p=page();b.text=el.textContent;touch(p);save();updateWordCount();$("#editedLabel").textContent=fmtEdited(p.updated);
  if(b.type==="text"){
    for(const[prefix,type]of MD_SHORTCUTS){
      if(b.text.startsWith(prefix)){b.type=type;b.text=b.text.slice(prefix.length);save();renderBlocks();focusBlock(b.id);return;}
    }
  }
  if(b.text.startsWith("/")&&!b.text.includes(" ")&&b.type!=="code")openSlash(b,el);
  else closeSlash();
}
function onBlockKey(e,b,el,idx){
  const p=page();
  if(slashState&&slashState.blockId===b.id){
    if(e.key==="ArrowDown"){e.preventDefault();slashState.index=Math.min(slashState.index+1,slashState.items.length-1);paintSlash();return;}
    if(e.key==="ArrowUp"){e.preventDefault();slashState.index=Math.max(slashState.index-1,0);paintSlash();return;}
    if(e.key==="Enter"){e.preventDefault();const item=slashState.items[slashState.index];if(item)applySlash(b,item.type);return;}
    if(e.key==="Escape"){closeSlash();return;}
  }
  if(e.key==="Enter"&&!e.shiftKey&&b.type!=="code"){
    e.preventDefault();
    const sel=getSelection();let after="";
    if(sel.rangeCount){const r=sel.getRangeAt(0);const pre=r.cloneRange();pre.selectNodeContents(el);pre.setEnd(r.endContainer,r.endOffset);const caret=pre.toString().length;after=b.text.slice(caret);b.text=b.text.slice(0,caret);}
    const keepType=["bulleted","numbered","todo"].includes(b.type)&&b.text.trim()!=="";
    const nb=blk(keepType?b.type:"text",after);
    p.blocks.splice(idx+1,0,nb);touch(p);save();renderBlocks();focusBlock(nb.id,false);
  }else if(e.key==="Backspace"&&el.textContent===""){
    e.preventDefault();
    if(p.blocks.length<=1){b.type="text";renderBlocks();focusBlock(b.id);return;}
    p.blocks.splice(idx,1);touch(p);save();renderBlocks();
    const prev=p.blocks[Math.max(0,idx-1)];if(prev&&prev.type!=="divider")focusBlock(prev.id);
  }else if(e.key==="ArrowUp"&&idx>0&&getSelection().anchorOffset===0){
    const prev=p.blocks[idx-1];if(prev&&prev.type!=="divider"){e.preventDefault();focusBlock(prev.id);}
  }else if(e.key==="ArrowDown"&&idx<p.blocks.length-1){
    const next=p.blocks[idx+1];if(next&&next.type!=="divider"){e.preventDefault();focusBlock(next.id,false);}
  }
}
function openSlash(b,el){
  const query=b.text.slice(1).toLowerCase();
  const items=BLOCK_TYPES.filter(t=>t.label.toLowerCase().includes(query)||t.type.includes(query));
  slashState={blockId:b.id,index:0,items};
  const menu=$("#slashMenu");menu.classList.remove("hidden");
  const r=el.getBoundingClientRect();
  menu.style.left=Math.min(r.left,window.innerWidth-336)+"px";
  menu.style.top=Math.min(r.bottom+6,window.innerHeight-356)+"px";
  paintSlash();
}
function paintSlash(){
  const menu=$("#slashMenu");if(!slashState)return;
  menu.innerHTML=slashState.items.length?`<div class="slash-head">Basic blocks</div>`+slashState.items.map((t,i)=>
    `<button class="slash-item ${i===slashState.index?"sel":""}" data-type="${t.type}" role="option"><span class="slash-ico">${esc(t.icon)}</span><span><strong>${esc(t.label)}</strong><small>${esc(t.desc)}</small></span></button>`).join("")
    :`<div class="search-empty">No matching blocks</div>`;
  menu.querySelectorAll(".slash-item").forEach(btn=>{
    btn.onmousedown=e=>{e.preventDefault();const p=page();const b=p.blocks.find(x=>x.id===slashState.blockId);if(b)applySlash(b,btn.dataset.type);};
  });
}
function applySlash(b,type){
  const p=page();closeSlash();
  if(type==="divider"){b.type="divider";b.text="";const nb=blk("text");p.blocks.splice(p.blocks.findIndex(x=>x.id===b.id)+1,0,nb);touch(p);save();renderBlocks();focusBlock(nb.id);return;}
  b.type=type;b.text="";if(type==="toggle"){b.open=true;b.child=b.child||"";}
  touch(p);save();renderBlocks();focusBlock(b.id);
}
function closeSlash(){slashState=null;$("#slashMenu").classList.add("hidden");}

/* Block menu */
let blockMenuId=null;
function openBlockMenu(id,anchor){
  blockMenuId=id;const menu=$("#blockMenu");const p=page();const idx=p.blocks.findIndex(b=>b.id===id);
  menu.innerHTML=`<div class="menu-label">Turn into</div>`+
    BLOCK_TYPES.map(t=>`<button class="menu-item" data-turn="${t.type}">${esc(t.icon)}&nbsp; ${esc(t.label)}</button>`).join("")+
    `<div class="menu-label">Actions</div>
     <button class="menu-item" data-act="dup"><span class="mi">⧉</span>Duplicate</button>
     <button class="menu-item" data-act="up" ${idx===0?"disabled style='opacity:.4'":""}><span class="mi">↑</span>Move up</button>
     <button class="menu-item" data-act="down" ${idx===p.blocks.length-1?"disabled style='opacity:.4'":""}><span class="mi">↓</span>Move down</button>
     <button class="menu-item danger" data-act="del"><span class="mi">🗑</span>Delete</button>`;
  menu.classList.remove("hidden");
  const r=anchor.getBoundingClientRect();
  menu.style.left=Math.min(r.right+6,window.innerWidth-256)+"px";
  menu.style.top=Math.min(r.top,window.innerHeight-menu.offsetHeight-16)+"px";
  menu.querySelectorAll("[data-turn]").forEach(btn=>btn.onclick=()=>{const b=p.blocks[idx];b.type=btn.dataset.turn;if(b.type==="divider")b.text="";touch(p);save();closeBlockMenu();renderBlocks();if(b.type!=="divider")focusBlock(b.id);});
  menu.querySelectorAll("[data-act]").forEach(btn=>btn.onclick=()=>{
    const act=btn.dataset.act;
    if(act==="dup"){const copy=JSON.parse(JSON.stringify(p.blocks[idx]));copy.id=uid();p.blocks.splice(idx+1,0,copy);}
    if(act==="del"){p.blocks.splice(idx,1);if(!p.blocks.length)p.blocks.push(blk("text"));}
    if(act==="up"&&idx>0)[p.blocks[idx-1],p.blocks[idx]]=[p.blocks[idx],p.blocks[idx-1]];
    if(act==="down"&&idx<p.blocks.length-1)[p.blocks[idx+1],p.blocks[idx]]=[p.blocks[idx],p.blocks[idx+1]];
    touch(p);save();closeBlockMenu();renderBlocks();
  });
}
function closeBlockMenu(){blockMenuId=null;$("#blockMenu").classList.add("hidden");}

/* ---------- Database ---------- */
function statusSelect(row,onchange){
  const sel=document.createElement("select");sel.setAttribute("aria-label","Status");
  STATUSES.forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s;o.selected=s===row.status;sel.appendChild(o);});
  sel.onchange=()=>onchange(sel.value);return sel;
}
function prioritySelect(row,onchange){
  const sel=document.createElement("select");sel.setAttribute("aria-label","Priority");
  PRIORITIES.forEach(s=>{const o=document.createElement("option");o.value=s;o.textContent=s+" priority";o.selected=s===row.priority;sel.appendChild(o);});
  sel.onchange=()=>onchange(sel.value);return sel;
}
function addRow(p,status="Not started"){
  const row={id:uid(),title:"",status,priority:"Medium"};p.rows.push(row);dbFilter="All";dbQuery="";touch(p);save();renderDatabase();
  const el=document.querySelector(`[data-row-title="${row.id}"]`);if(el){el.focus();}
}
let dbFilter="All",dbSort="none",dbQuery="";
function displayRows(p){
  let rows=p.rows.filter(r=>(dbFilter==="All"||r.status===dbFilter)&&(!dbQuery||r.title.toLowerCase().includes(dbQuery)));
  if(dbSort==="title")rows=[...rows].sort((a,b)=>a.title.localeCompare(b.title));
  if(dbSort==="priority"){const rank={High:0,Medium:1,Low:2};rows=[...rows].sort((a,b)=>rank[a.priority]-rank[b.priority]);}
  return rows;
}
function renderDatabase(){
  const p=page(),wrap=$("#database");wrap.innerHTML="";
  const rows=displayRows(p);
  const bar=document.createElement("div");bar.className="db-toolbar";
  bar.innerHTML=`<button class="db-tab ${p.dbView==="table"?"active":""}" data-view="table"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M9 10v9M15 10v9"/></svg>Table</button>
    <button class="db-tab ${p.dbView==="board"?"active":""}" data-view="board"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="5" height="14" rx="1.5"/></svg>Board</button><span class="spacer"></span>`;
  const filterBtn=document.createElement("button");filterBtn.className="db-tool"+(dbFilter!=="All"?" on":"");
  filterBtn.textContent=dbFilter==="All"?"Filter":"Filter: "+dbFilter;filterBtn.title="Filter by status";
  filterBtn.onclick=()=>{const opts=["All",...STATUSES];dbFilter=opts[(opts.indexOf(dbFilter)+1)%opts.length];renderDatabase();};
  const sortBtn=document.createElement("button");sortBtn.className="db-tool"+(dbSort!=="none"?" on":"");
  sortBtn.textContent=dbSort==="none"?"Sort":dbSort==="title"?"Sort: A–Z":"Sort: Priority";sortBtn.title="Sort rows";
  sortBtn.onclick=()=>{dbSort=dbSort==="none"?"title":dbSort==="title"?"priority":"none";renderDatabase();};
  const search=document.createElement("input");search.className="db-search";search.type="text";
  search.placeholder="Search";search.value=dbQuery;search.setAttribute("aria-label","Search rows");
  search.addEventListener("input",()=>{dbQuery=search.value.trim().toLowerCase();renderDatabase();
    const n=document.querySelector(".db-search");if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length);}});
  const newBtn=document.createElement("button");newBtn.className="primary-btn";newBtn.textContent="New";newBtn.onclick=()=>addRow(p);
  bar.append(filterBtn,sortBtn,search,newBtn);wrap.appendChild(bar);
  bar.querySelectorAll(".db-tab").forEach(t=>t.onclick=()=>{p.dbView=t.dataset.view;save();renderDatabase();});
  if(p.dbView==="table"){
    const table=document.createElement("table");table.className="db-table";
    table.innerHTML="<thead><tr><th><span class=\"th-ico\">Aa</span>Name</th><th><span class=\"th-ico\">◉</span>Status</th><th><span class=\"th-ico\">◇</span>Priority</th><th></th></tr></thead>";
    const tbody=document.createElement("tbody");
    if(!rows.length){const tr=document.createElement("tr");tr.innerHTML=`<td colspan="4" style="color:var(--faint)">No rows match the current filter.</td>`;tbody.appendChild(tr);}
    rows.forEach(row=>{
      const tr=document.createElement("tr");
      const tdT=document.createElement("td");const title=document.createElement("div");
      title.className="db-title";title.contentEditable="true";title.dataset.rowTitle=row.id;title.textContent=row.title;
      title.setAttribute("aria-label","Row title");
      title.addEventListener("input",()=>{row.title=title.textContent;touch(p);save();updateWordCount();});
      title.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addRow(p,row.status);}});
      tdT.appendChild(title);
      const tdS=document.createElement("td");
      const pill=document.createElement("span");pill.className="pill "+pillClass(row.status);pill.textContent=row.status;
      tdS.append(pill,statusSelect(row,v=>{row.status=v;touch(p);save();renderDatabase();}));
      const tdP=document.createElement("td");
      const pp=document.createElement("span");pp.className="pill "+pillClass(row.priority);pp.textContent=row.priority;
      tdP.append(pp,prioritySelect(row,v=>{row.priority=v;touch(p);save();renderDatabase();}));
      const tdD=document.createElement("td");const del=document.createElement("button");
      del.className="row-del";del.textContent="✕";del.setAttribute("aria-label","Delete row");
      del.onclick=()=>{p.rows=p.rows.filter(r=>r.id!==row.id);touch(p);save();renderDatabase();};
      tdD.appendChild(del);tr.append(tdT,tdS,tdP,tdD);tbody.appendChild(tr);
    });
    table.appendChild(tbody);const tw=document.createElement("div");tw.className="db-table-wrap";tw.appendChild(table);wrap.appendChild(tw);
    const add=document.createElement("button");add.className="db-add-row";add.textContent="＋ New";add.onclick=()=>addRow(p);wrap.appendChild(add);
  }else{
    const board=document.createElement("div");board.className="board";
    STATUSES.forEach(status=>{
      const col=document.createElement("div");col.className="board-col";
      const colRows=rows.filter(r=>r.status===status);
      col.innerHTML=`<div class="board-head"><span class="pill ${pillClass(status)}">${esc(status)}</span><span class="count">${colRows.length}</span><button class="mini-btn" aria-label="Add card to ${esc(status)}">＋</button></div>`;
      col.querySelector(".mini-btn").onclick=()=>addRow(p,status);
      colRows.forEach(row=>{
        const card=document.createElement("div");card.className="card";card.draggable=true;
        const title=document.createElement("div");title.className="card-title";title.contentEditable="true";
        title.dataset.rowTitle=row.id;title.textContent=row.title;title.setAttribute("aria-label","Card title");
        title.addEventListener("input",()=>{row.title=title.textContent;touch(p);save();updateWordCount();});
        title.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();title.blur();}});
        const meta=document.createElement("div");meta.className="card-meta";
        const pp=document.createElement("span");pp.className="pill "+pillClass(row.priority);pp.textContent=row.priority;
        const del=document.createElement("button");del.className="row-del";del.textContent="✕";del.setAttribute("aria-label","Delete card");
        del.onclick=()=>{p.rows=p.rows.filter(r=>r.id!==row.id);touch(p);save();renderDatabase();};
        meta.append(pp,prioritySelect(row,v=>{row.priority=v;touch(p);save();renderDatabase();}),
          statusSelect(row,v=>{row.status=v;touch(p);save();renderDatabase();}),del);
        card.append(title,meta);
        card.ondragstart=e=>{try{e.dataTransfer.setData("text/plain",row.id);}catch(err){}e.dataTransfer.effectAllowed="move";};
        col.appendChild(card);
      });
      const add=document.createElement("button");add.className="board-add";add.textContent="＋ New";add.onclick=()=>addRow(p,status);
      col.appendChild(add);
      col.ondragover=e=>{e.preventDefault();col.classList.add("drag-over");};
      col.ondragleave=()=>col.classList.remove("drag-over");
      col.ondrop=e=>{e.preventDefault();col.classList.remove("drag-over");
        const id=e.dataTransfer.getData("text/plain");const row=p.rows.find(r=>r.id===id);
        if(row&&row.status!==status){row.status=status;touch(p);save();renderDatabase();}};
      board.appendChild(col);
    });
    wrap.appendChild(board);
  }
  updateWordCount();
}

/* ---------- Page operations ---------- */
function createPage(parentId=null,template=null){
  const t=now();
  const p={id:uid(),title:template?template.title:"",icon:template?template.icon:"📄",cover:null,favorite:false,
    parentId,status:"Draft",tags:template?[...template.tags]:[],created:t,updated:t,deleted:false,
    blocks:template?template.blocks():[blk("text")],isDatabase:!!(template&&template.isDatabase),
    rows:template&&template.rows?template.rows():[],dbView:"table"};
  state.pages[p.id]=p;state.order.push(p.id);
  if(parentId)state.expanded[parentId]=true;
  state.currentId=p.id;save();renderAll();
  const title=$("#pageTitle");title.focus();
  const sel=getSelection(),r=document.createRange();r.selectNodeContents(title);r.collapse(false);sel.removeAllRanges();sel.addRange(r);
  return p;
}
function duplicatePage(id){
  const src=state.pages[id];const copy=JSON.parse(JSON.stringify(src));
  copy.id=uid();copy.title=(src.title||"Untitled")+" (copy)";copy.created=now();copy.updated=now();copy.deleted=false;
  copy.blocks.forEach(b=>b.id=uid());copy.rows.forEach(r=>r.id=uid());
  state.pages[copy.id]=copy;state.order.splice(state.order.indexOf(id)+1,0,copy.id);
  state.currentId=copy.id;save();renderAll();toast("Page duplicated");
}
function deletePage(id){
  const p=state.pages[id];p.deleted=true;
  if(state.currentId===id){
    const next=childrenOf(null).find(x=>x.id!==id)||Object.values(state.pages).find(x=>!x.deleted&&x.id!==id);
    if(next)state.currentId=next.id;
    else{const np={id:uid(),title:"Untitled",icon:"📄",cover:null,favorite:false,parentId:null,status:"Draft",tags:[],created:now(),updated:now(),deleted:false,blocks:[blk("text")],isDatabase:false,rows:[],dbView:"table"};state.pages[np.id]=np;state.order.push(np.id);state.currentId=np.id;}
  }
  save();renderAll();toast("Moved to Trash");
}
function exportMarkdown(p){
  let md=`# ${p.icon||""} ${p.title||"Untitled"}\n\n`;
  if(p.isDatabase){
    md+="| Name | Status | Priority |\n|---|---|---|\n";
    p.rows.forEach(r=>{md+=`| ${r.title.replace(/\|/g,"\\|")} | ${r.status} | ${r.priority} |\n`;});
  }else{
    let num=0;
    p.blocks.forEach(b=>{
      if(b.type==="numbered")num++;else num=0;
      switch(b.type){
        case"h1":md+=`# ${b.text}\n\n`;break;case"h2":md+=`## ${b.text}\n\n`;break;case"h3":md+=`### ${b.text}\n\n`;break;
        case"bulleted":md+=`- ${b.text}\n`;break;case"numbered":md+=`${num}. ${b.text}\n`;break;
        case"todo":md+=`- [${b.checked?"x":" "}] ${b.text}\n`;break;case"quote":md+=`> ${b.text}\n\n`;break;
        case"callout":md+=`> 💡 ${b.text}\n\n`;break;case"code":md+="```\n"+b.text+"\n```\n\n";break;
        case"divider":md+="---\n\n";break;case"toggle":md+=`**${b.text}**\n\n${b.child||""}\n\n`;break;
        default:md+=b.text+"\n\n";
      }
    });
  }
  md+=`\n---\nExported from NOTNotebook by Ridvvann Abdi\n`;
  const blob=new Blob([md],{type:"text/markdown"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=(p.title||"untitled").replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-").toLowerCase()+".md";
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Exported as Markdown");
}

/* ---------- Templates ---------- */
const TEMPLATES=[
 {title:"Meeting Notes",icon:"📝",tags:["meetings"],desc:"Agenda, discussion, decisions, and action items.",blocks:()=>[
   blk("h2","Agenda"),blk("bulleted","Updates since last time"),blk("bulleted","Main discussion topic"),blk("bulleted","Decisions needed"),
   blk("h2","Discussion"),blk("text",""),blk("h2","Decisions"),blk("bulleted",""),
   blk("h2","Action items"),blk("todo",""),blk("todo","")]},
 {title:"Project Plan",icon:"🎯",tags:["work","planning"],desc:"Goal, milestones, risks, and owners in one page.",blocks:()=>[
   blk("callout","One-line goal: what does success look like?"),blk("h2","Milestones"),
   blk("todo","Milestone 1"),blk("todo","Milestone 2"),blk("todo","Launch"),
   blk("h2","Risks & blockers"),blk("bulleted",""),blk("h2","Notes"),blk("text","")]},
 {title:"Weekly Review",icon:"🌱",tags:["personal","review"],desc:"Wins, lessons, and priorities for next week.",blocks:()=>[
   blk("h2","Wins this week"),blk("bulleted",""),blk("h2","Lessons"),blk("bulleted",""),
   blk("h2","Top 3 next week"),blk("numbered",""),blk("numbered",""),blk("numbered",""),
   blk("quote","What would make next week a success?")]},
 {title:"Study Notes",icon:"📚",tags:["study"],desc:"Key concepts, examples, and questions to revisit.",blocks:()=>[
   blk("h2","Key concepts"),blk("bulleted",""),blk("h2","Examples"),blk("code","// example here"),
   blk("toggle","Questions to revisit",{child:"Write questions here and answer them later."}),
   blk("h2","Summary"),blk("text","")]},
 {title:"Task Database",icon:"✅",tags:["tasks","database"],desc:"Table + board database to track work by status.",isDatabase:true,
   blocks:()=>[],rows:()=>[
     {id:uid(),title:"First task",status:"Not started",priority:"High"},
     {id:uid(),title:"Second task",status:"In progress",priority:"Medium"},
     {id:uid(),title:"Done example",status:"Done",priority:"Low"}]},
 {title:"Daily Journal",icon:"🌅",tags:["personal","journal"],desc:"Morning intention, highlights, and gratitude.",blocks:()=>[
   blk("h2","Today's intention"),blk("text",""),blk("h2","Highlights"),blk("bulleted",""),
   blk("h2","Grateful for"),blk("bulleted",""),blk("h2","Tomorrow"),blk("todo","")]},
];
function renderTemplates(){
  const grid=$("#templateGrid");grid.innerHTML="";
  TEMPLATES.forEach(t=>{
    const card=document.createElement("button");card.className="template-card";
    card.innerHTML=`<span class="t-ico">${t.icon}</span><strong>${esc(t.title)}</strong><small>${esc(t.desc)}</small>`;
    card.onclick=()=>{closeModal("templatesModal");createPage(null,t);toast(`Created from ${t.title} template`);};
    grid.appendChild(card);
  });
}

/* ---------- Search ---------- */
let searchIndex=0,searchItems=[];
function runSearch(q){
  q=q.trim().toLowerCase();searchIndex=0;
  const all=Object.values(state.pages).filter(p=>!p.deleted);
  searchItems=all.filter(p=>{
    if(!q)return true;
    const hay=(p.title+" "+p.tags.join(" ")+" "+p.blocks.map(b=>b.text+" "+(b.child||"")).join(" ")+" "+p.rows.map(r=>r.title).join(" ")).toLowerCase();
    return hay.includes(q);
  }).slice(0,12);
  const wrap=$("#searchResults");wrap.innerHTML="";
  if(!searchItems.length){wrap.innerHTML=`<div class="search-empty">No results for “${esc(q)}”</div>`;return;}
  searchItems.forEach((p,i)=>{
    const snippet=p.isDatabase?p.rows.map(r=>r.title).join(" · "):p.blocks.map(b=>b.text).filter(Boolean).join(" · ");
    const btn=document.createElement("button");btn.className="search-item"+(i===searchIndex?" sel":"");
    btn.innerHTML=`<span class="s-ico">${esc(p.icon||"📄")}</span><span><strong>${esc(p.title||"Untitled")}</strong><small>${esc(snippet.slice(0,110))}</small></span>`;
    btn.onclick=()=>{closeModal("searchModal");openPage(p.id);};
    btn.onmouseenter=()=>{searchIndex=i;paintSearchSel();};
    wrap.appendChild(btn);
  });
}
function paintSearchSel(){$$("#searchResults .search-item").forEach((el,i)=>el.classList.toggle("sel",i===searchIndex));}

/* ---------- Trash / Inbox ---------- */
function renderTrash(){
  const wrap=$("#trashList");wrap.innerHTML="";
  const trashed=Object.values(state.pages).filter(p=>p.deleted);
  if(!trashed.length){wrap.innerHTML=`<div class="search-empty">Trash is empty. Deleted pages land here first.</div>`;return;}
  trashed.forEach(p=>{
    const row=document.createElement("div");row.className="trash-row";
    row.innerHTML=`<span style="font-size:20px">${esc(p.icon||"📄")}</span><span class="grow"><strong>${esc(p.title||"Untitled")}</strong><small>Last edited ${esc(fmtDate(p.updated))}</small></span>`;
    const restore=document.createElement("button");restore.className="small-btn";restore.textContent="Restore";
    restore.onclick=()=>{p.deleted=false;save();renderAll();renderTrash();toast("Page restored");};
    const del=document.createElement("button");del.className="small-btn danger";del.textContent="Delete forever";
    del.onclick=()=>{if(confirm(`Permanently delete “${p.title||"Untitled"}”? This cannot be undone.`)){delete state.pages[p.id];state.order=state.order.filter(i=>i!==p.id);save();renderAll();renderTrash();toast("Deleted permanently");}};
    row.append(restore,del);wrap.appendChild(row);
  });
}
function renderInbox(){
  const wrap=$("#inboxList");
  const items=[
    {icon:"🚀",title:"Welcome to NOTNotebook",body:"Your workspace is ready. Open Getting Started for a 2-minute tour."},
    {icon:"🧩",title:"Try a template",body:"Meeting Notes, Project Plan, Weekly Review and more are in Templates."},
    {icon:"⌨️",title:"Keyboard shortcuts",body:"Ctrl+K searches everything. Type / in any block for commands."},
  ];
  wrap.innerHTML=items.map(i=>`<div class="inbox-row"><span style="font-size:20px">${i.icon}</span><span class="grow"><strong>${esc(i.title)}</strong><small>${esc(i.body)}</small></span></div>`).join("");
}

/* ---------- Pickers ---------- */
function buildPickers(){
  const ep=$("#emojiPicker");
  ep.innerHTML=`<div class="menu-label">Page icon</div><div class="emoji-grid">${EMOJIS.map(e=>`<button data-emoji="${e}" aria-label="Set icon ${e}">${e}</button>`).join("")}</div>`;
  ep.querySelectorAll("[data-emoji]").forEach(b=>b.onclick=()=>{const p=page();p.icon=b.dataset.emoji;touch(p);save();ep.classList.add("hidden");renderAll();});
  const cp=$("#coverPicker");
  cp.innerHTML=`<div class="menu-label">Cover</div><div class="cover-grid">${COVERS.map((c,i)=>`<button class="cover-swatch" data-cover="${i}" title="${esc(c.name)}" aria-label="Cover ${esc(c.name)}" style="background:${c.css}"></button>`).join("")}</div><button class="menu-item" id="removeCover">🚫 Remove cover</button>`;
  cp.querySelectorAll("[data-cover]").forEach(b=>b.onclick=()=>{const p=page();p.cover=Number(b.dataset.cover);touch(p);save();cp.classList.add("hidden");renderHead();});
  cp.querySelector("#removeCover").onclick=()=>{const p=page();p.cover=null;touch(p);save();cp.classList.add("hidden");renderHead();};
}
function togglePopover(sel){
  const el=$(sel),was=el.classList.contains("hidden");
  ["#wsMenu","#pageMenu","#emojiPicker","#coverPicker"].forEach(s=>$(s).classList.add("hidden"));
  closeBlockMenu();
  if(was)el.classList.remove("hidden");
}

/* ---------- Modals / sidebar mobile ---------- */
function openModal(id){$("#"+id).classList.remove("hidden");}
function closeModal(id){$("#"+id).classList.add("hidden");}
function closeSidebarMobile(){$("#sidebar").classList.add("collapsed");$("#scrim").classList.add("hidden");}
function applyTheme(){
  document.documentElement.dataset.theme=state.theme;
  $("#themeLabel").textContent=state.theme==="dark"?"Light mode":"Dark mode";
}
function renderAll(){renderSidebar();renderHead();renderBlocks();}

/* ---------- Events ---------- */
function bindEvents(){
  $("#wsSwitcher").onclick=e=>{e.stopPropagation();togglePopover("#wsMenu");};
  $("#wsMenuSettings").onclick=()=>{togglePopover("#wsMenu");toast("Local-first workspace — no members to manage, it's all yours.");};
  $("#wsMenuExport").onclick=()=>{togglePopover("#wsMenu");exportMarkdown(page());};
  $("#collapseSidebar").onclick=()=>{$("#sidebar").classList.add("collapsed");$("#scrim").classList.add("hidden");};
  $("#hamburger").onclick=()=>{$("#sidebar").classList.remove("collapsed");if(window.innerWidth<=860)$("#scrim").classList.remove("hidden");};
  $("#scrim").onclick=closeSidebarMobile;
  $("#searchBtn").onclick=()=>{openModal("searchModal");$("#searchInput").value="";runSearch("");setTimeout(()=>$("#searchInput").focus(),30);};
  $("#homeBtn").onclick=()=>{const first=childrenOf(null)[0];if(first)openPage(first.id);};
  $("#inboxBtn").onclick=()=>{state.inboxRead=true;save();renderSidebar();renderInbox();openModal("inboxModal");};
  $("#addRootPage").onclick=()=>createPage(null);
  $("#newPageBtn").onclick=()=>createPage(null);
  $("#templatesBtn").onclick=()=>{renderTemplates();openModal("templatesModal");};
  $("#trashBtn").onclick=()=>{renderTrash();openModal("trashModal");};
  $("#themeBtn").onclick=()=>{state.theme=state.theme==="dark"?"light":"dark";save();applyTheme();};
  $("#favBtn").onclick=()=>{const p=page();p.favorite=!p.favorite;touch(p);save();renderAll();};
  $("#exportBtn").onclick=()=>exportMarkdown(page());
  $("#shareBtn").onclick=()=>{$("#shareLink").value=location.origin+location.pathname+"#"+page().id;openModal("shareModal");};
  $("#copyShareBtn").onclick=async()=>{try{await navigator.clipboard.writeText($("#shareLink").value);toast("Link copied");}catch(e){$("#shareLink").select();document.execCommand("copy");toast("Link copied");}};
  $("#shareExportBtn").onclick=()=>{closeModal("shareModal");exportMarkdown(page());};
  $("#pageMenuBtn").onclick=e=>{e.stopPropagation();togglePopover("#pageMenu");};
  $("#pmDuplicate").onclick=()=>{togglePopover("#pageMenu");duplicatePage(state.currentId);};
  $("#pmSubpage").onclick=()=>{togglePopover("#pageMenu");createPage(state.currentId);};
  $("#pmCopyLink").onclick=async()=>{togglePopover("#pageMenu");try{await navigator.clipboard.writeText(location.origin+location.pathname+"#"+page().id);toast("Page link copied");}catch(e){toast("Copy failed in this browser");}};
  $("#pmExport").onclick=()=>{togglePopover("#pageMenu");exportMarkdown(page());};
  $("#pmDelete").onclick=()=>{togglePopover("#pageMenu");deletePage(state.currentId);};
  $("#pageIcon").onclick=e=>{e.stopPropagation();togglePopover("#emojiPicker");};
  $("#addIconBtn").onclick=e=>{e.stopPropagation();togglePopover("#emojiPicker");};
  $("#addCoverBtn").onclick=e=>{e.stopPropagation();togglePopover("#coverPicker");};
  $("#changeCoverBtn").onclick=e=>{e.stopPropagation();togglePopover("#coverPicker");};
  $("#repositionCoverBtn").onclick=e=>{e.stopPropagation();coverPos=coverPos==="center"?"top":coverPos==="top"?"bottom":"center";$("#cover").style.backgroundPosition=coverPos;toast("Cover position: "+coverPos);};
  const title=$("#pageTitle");
  title.addEventListener("input",()=>{const p=page();p.title=title.textContent.trim();touch(p);save();renderSidebar();$("#editedLabel").textContent=fmtEdited(p.updated);document.title=`${p.icon||""} ${p.title||"Untitled"} — NOTNotebook`;});
  title.addEventListener("keydown",e=>{
    if(e.key==="Enter"){e.preventDefault();const p=page();
      if(p.isDatabase){const el=document.querySelector("[data-row-title]");if(el)el.focus();}
      else if(p.blocks.length&&p.blocks[0].type!=="divider")focusBlock(p.blocks[0].id,false);}
  });
  title.addEventListener("paste",e=>{e.preventDefault();document.execCommand("insertText",false,(e.clipboardData||window.clipboardData).getData("text").replace(/\n/g," "));});
  $("#addBlockBtn").onclick=()=>{const p=page();const nb=blk("text");p.blocks.push(nb);touch(p);save();renderBlocks();focusBlock(nb.id);};
  $$(".close-modal").forEach(b=>b.onclick=()=>closeModal(b.dataset.close));
  $$(".modal").forEach(m=>m.addEventListener("mousedown",e=>{if(e.target===m)m.classList.add("hidden");}));
  const si=$("#searchInput");
  si.addEventListener("input",()=>runSearch(si.value));
  si.addEventListener("keydown",e=>{
    if(e.key==="ArrowDown"){e.preventDefault();searchIndex=Math.min(searchIndex+1,searchItems.length-1);paintSearchSel();}
    else if(e.key==="ArrowUp"){e.preventDefault();searchIndex=Math.max(searchIndex-1,0);paintSearchSel();}
    else if(e.key==="Enter"){const p=searchItems[searchIndex];if(p){closeModal("searchModal");openPage(p.id);}}
  });
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openModal("searchModal");$("#searchInput").value="";runSearch("");setTimeout(()=>$("#searchInput").focus(),30);}
    if(e.key==="Escape"){$$(".modal").forEach(m=>m.classList.add("hidden"));closeSlash();closeBlockMenu();
      ["#wsMenu","#pageMenu","#emojiPicker","#coverPicker"].forEach(s=>$(s).classList.add("hidden"));}
  });
  document.addEventListener("click",e=>{
    if(!e.target.closest(".popover")&&!e.target.closest("#wsSwitcher")&&!e.target.closest("#pageMenuBtn")&&
       !e.target.closest("#pageIcon")&&!e.target.closest("#addIconBtn")&&!e.target.closest("#addCoverBtn")&&!e.target.closest("#changeCoverBtn")&&!e.target.closest("#repositionCoverBtn"))
      ["#wsMenu","#pageMenu","#emojiPicker","#coverPicker"].forEach(s=>$(s).classList.add("hidden"));
    if(!e.target.closest("#blockMenu")&&!e.target.closest(".block-handle"))closeBlockMenu();
    if(slashState&&!e.target.closest("#slashMenu")&&!e.target.closest(".block-text"))closeSlash();
  });
  window.addEventListener("resize",()=>{if(window.innerWidth>860)$("#scrim").classList.add("hidden");});
}

/* ---------- Init ---------- */
(function init(){
  if(window.innerWidth<=860)$("#sidebar").classList.add("collapsed");
  const hashId=location.hash.replace("#","");
  if(hashId&&state.pages[hashId]&&!state.pages[hashId].deleted)state.currentId=hashId;
  if(!page()||page().deleted){const first=Object.values(state.pages).find(p=>!p.deleted);if(first)state.currentId=first.id;}
  applyTheme();buildPickers();bindEvents();renderAll();save();
})();
