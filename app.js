/* StudyHub authenticated client. Never put a Supabase secret/service_role key here. */
const SUPABASE_URL="https://lmflzhnditioisnuqksj.supabase.co";
const SUPABASE_KEY="sb_publishable_s1gncrvwJ2kJ_n9HCUqEnQ_M2-C7c_E";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=id=>document.getElementById(id);

/* StudyHub section pages: category tabs open a directory, each feature opens as its own page. */
(function initStudyHubTabs(){
  const root=document.getElementById("app-view");
  const nav=document.getElementById("studyhub-tabs");
  if(!root||!nav)return;
  const descriptions={home:"Your dashboard and personal study workspace.",study:"Choose one study tool to open.",exams:"Open an exam and revision tool.",stem:"Choose a science or maths tool.",writing:"Open a writing and language tool.",community:"Open a community feature.",resources:"Browse learning resources.",profiles:"View profile pictures from your profile and accepted friends."};
  const titleOf=panel=>((panel.querySelector("h2")||{}).textContent||"Study section").trim();
  function category(title){
    const t=title.toLowerCase();
    if(/profile pictures/.test(t))return "profiles";
    if(/homework|quick notes|study planner/.test(t))return "home";
    if(/exam|question bank|question paper|worksheet|revision checklist|readiness|random revision|grade calculator|countdown/.test(t))return "exams";
    if(/calculator|converter|periodic table|geometry|formula library|stem toolbox|physics|chemistry|trigonometry|log calculator|distance & midpoint|discount|temperature|roman numeral|linear equation|base converter|sequence|triangle area|circle calculator|3d volume|fraction–decimal|permutations|combinations|interest|factorial|quartiles|linear function table|probability/.test(t))return "stem";
    if(/community|study group|leaderboard|challenge|discussion forum|teacher|parent|live class|resource sharing/.test(t))return "community";
    if(/kerala syllabus|textbook|resource|bookmark|pdf study/.test(t))return "resources";
    if(/multiplication tables?/.test(t))return "stem";
    if(/world alphabets?/.test(t))return "writing";
    if(/dictionary|notes|mind map|voice notes|reading|journal|vocabulary|grammar|typing|text-to-speech|essay|presentation|debate|citation|word & character|spelling|text case|character frequency|reflection/.test(t))return "writing";
    return "study";
  }
  const panels=[...root.querySelectorAll("section.panel")];
  panels.forEach(panel=>{panel.dataset.tab=category(titleOf(panel));panel.classList.add("tab-hidden");});
  const heading=root.querySelector(".dashboard-heading"),stats=root.querySelector(".stats-grid");
  const directory=document.createElement("section");
  directory.id="section-directory";
  directory.className="section-directory";
  const directoryTitle=document.createElement("h2");
  directoryTitle.className="directory-title";
  const directoryText=document.createElement("p");
  directoryText.className="directory-description";
  const search=document.createElement("input");
  search.type="search";search.className="section-search";
  search.placeholder="Search any StudyHub tool…";
  search.setAttribute("aria-label","Search all StudyHub sections");
  const tiles=document.createElement("div");
  tiles.className="section-tile-grid";
  directory.append(directoryTitle,directoryText,search,tiles);
  nav.insertAdjacentElement("afterend",directory);
  const pageBar=document.createElement("div");
  pageBar.className="section-page-bar";
  const back=document.createElement("button");
  back.type="button";back.className="section-back-button";back.textContent="← All sections";
  const pageName=document.createElement("strong");
  pageBar.append(back,pageName);
  directory.insertAdjacentElement("afterend",pageBar);
  pageBar.hidden=true;
  const buttons=[...nav.querySelectorAll("[data-tab]")];
  let activeTab="home";
  function showDirectory(tab){
    activeTab=tab;
    buttons.forEach(b=>{const active=b.dataset.tab===tab;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});
    panels.forEach(p=>p.classList.add("tab-hidden"));
    if(heading)heading.classList.toggle("tab-hidden",tab!=="home");
    if(stats)stats.classList.toggle("tab-hidden",tab!=="home");
    directory.hidden=false;pageBar.hidden=true;
    directoryTitle.textContent=(buttons.find(b=>b.dataset.tab===tab)?.textContent||"StudyHub")+" sections";
    directoryText.textContent=descriptions[tab]||"Choose a section to open.";
    tiles.replaceChildren();
    search.value="";
    if(tab==="home"){
      const dash=document.createElement("button");dash.type="button";dash.className="section-tile";dash.innerHTML='<span class="section-tile-icon">⌂</span><span class="section-tile-title">Dashboard</span><span class="section-tile-meta">Your overview and progress</span>';
      dash.addEventListener("click",()=>openDashboard());tiles.append(dash);
    }
    panels.filter(p=>p.dataset.tab===tab).forEach(panel=>{
      const tile=document.createElement("button");tile.type="button";tile.className="section-tile";
      const icon=document.createElement("span");icon.className="section-tile-icon";icon.textContent=(panel.querySelector(".panel-symbol")?.textContent||"✦").trim();
      const name=document.createElement("span");name.className="section-tile-title";name.textContent=titleOf(panel);
      const meta=document.createElement("span");meta.className="section-tile-meta";meta.textContent="Open section →";
      tile.append(icon,name,meta);tile.addEventListener("click",()=>openPanel(panel));tiles.append(tile);
    });
    if(!tiles.children.length){const empty=document.createElement("p");empty.className="empty-state";empty.textContent="More sections are coming soon.";tiles.append(empty);}
    try{sessionStorage.setItem("studyhub-active-tab",tab)}catch{}
    window.scrollTo({top:0,behavior:"auto"});
  }
  function openPanel(panel){
    directory.hidden=true;pageBar.hidden=false;pageBar.classList.toggle("profile-gallery-pagebar",panel.classList.contains("profile-gallery-panel"));pageName.textContent=titleOf(panel);
    panels.forEach(p=>p.classList.toggle("tab-hidden",p!==panel));
    if(heading)heading.classList.add("tab-hidden");if(stats)stats.classList.add("tab-hidden");
    window.scrollTo({top:0,behavior:"auto"});
  }
  function openDashboard(){
    directory.hidden=true;pageBar.hidden=false;pageName.textContent="Dashboard";
    panels.forEach(p=>p.classList.add("tab-hidden"));
    if(heading)heading.classList.remove("tab-hidden");if(stats)stats.classList.remove("tab-hidden");
    window.scrollTo({top:0,behavior:"auto"});
  }
  search.addEventListener("input",()=>{
    const q=search.value.trim().toLowerCase();
    tiles.replaceChildren();
    if(!q){showDirectory(activeTab);return;}
    const matches=panels.filter(panel=>titleOf(panel).toLowerCase().includes(q));
    matches.forEach(panel=>{
      const tile=document.createElement("button");tile.type="button";tile.className="section-tile";
      const icon=document.createElement("span");icon.className="section-tile-icon";icon.textContent=(panel.querySelector(".panel-symbol")?.textContent||"✦").trim();
      const copy=document.createElement("span");copy.className="section-search-copy";
      const name=document.createElement("span");name.className="section-tile-title";name.textContent=titleOf(panel);
      const meta=document.createElement("span");meta.className="section-tile-meta";meta.textContent=(buttons.find(b=>b.dataset.tab===panel.dataset.tab)?.textContent||"Study")+" · Open section →";
      copy.append(name,meta);tile.append(icon,copy);
      tile.addEventListener("click",()=>{activeTab=panel.dataset.tab;openPanel(panel);});
      tiles.append(tile);
    });
    if(!matches.length){const empty=document.createElement("p");empty.className="empty-state";empty.textContent="No matching StudyHub tools. Try another word.";tiles.append(empty);}
  });
  back.addEventListener("click",()=>showDirectory(activeTab));
  const resourcePanel=panels.find(p=>p.dataset.tab==="resources"&&/resources/i.test(titleOf(p)));
  if(resourcePanel){
    const resourceData=[["📚","Samagra Plus","Kerala syllabus textbooks, digital lessons, videos, activities and quizzes.","https://samagra.kite.kerala.gov.in/"],["🏫","SCERT Kerala","Official Kerala curriculum information and school textbook resources.","https://scert.kerala.gov.in/"],["💻","KITE Kerala","Kerala's education technology initiatives and digital learning services.","https://kite.kerala.gov.in/"],["🎓","DIKSHA","School lessons, videos and QR-code-linked textbook learning materials.","https://diksha.gov.in/"],["📖","ePathshala","Free digital textbooks and audio-visual learning materials.","https://epathshala.nic.in/"],["➗","Khan Academy","Free lessons and practice activities, especially for Maths and Science.","https://www.khanacademy.org/"],["📘","NCERT eResources","Digital educational resources and learning materials from NCERT.","https://ncert.nic.in/eresources.php?ln=en"],["🌍","NROER","Open educational resources including videos, documents and interactive content.","https://nroer.gov.in/"],["📺","SWAYAM PRABHA","Educational programmes and recorded learning content through channels.","https://www.swayamprabha.gov.in/"],["📗","Kerala Textbook Reader","Open the Kerala digital textbook and learning-resource portal for class-wise materials.","https://samagra.kite.kerala.gov.in/"],["📝","Aplus Blog","Open the Aplus Blog learning-resource search that was linked in the earlier StudyHub resources area.","https://www.google.com/search?q=aplus+blog"]];
    const grid=resourcePanel.querySelector("#resource-icon-grid");
    const detail=resourcePanel.querySelector("#resource-detail");
    const backResource=resourcePanel.querySelector("#resource-back");
    resourcePanel.addEventListener("click",event=>{
      const card=event.target.closest("button[data-resource]");
      if(card&&grid&&detail){
        const item=resourceData[Number(card.dataset.resource)];
        if(!item)return;
        resourcePanel.querySelector("#resource-detail-icon").textContent=item[0];
        resourcePanel.querySelector("#resource-detail-title").textContent=item[1];
        resourcePanel.querySelector("#resource-detail-description").textContent=item[2];
        const link=resourcePanel.querySelector("#resource-detail-link");
        link.href=item[3];
        grid.hidden=true;detail.hidden=false;
      }
      if(event.target.closest("#resource-back")&&grid&&detail){detail.hidden=true;grid.hidden=false;}
    });
  }
  // Capture tab taps before any other page handlers; works for mouse and touch.
  nav.addEventListener("click",event=>{
    const button=event.target.closest("button[data-tab]");
    if(!button||!nav.contains(button))return;
    event.preventDefault();
    if(button.dataset.tab==="resources"){
      const resourcePanel=panels.find(p=>p.dataset.tab==="resources"&&/kerala syllabus hub/i.test(titleOf(p)));
      if(resourcePanel)openPanel(resourcePanel);else showDirectory("resources");
    }else showDirectory(button.dataset.tab);
  },true);
  buttons.forEach(button=>{
    button.setAttribute("role","tab");
    button.style.pointerEvents="auto";
    button.style.position="relative";
    button.style.zIndex="2";
  });
  let initial="home";try{const saved=sessionStorage.getItem("studyhub-active-tab");if(buttons.some(b=>b.dataset.tab===saved))initial=saved}catch{}
  showDirectory(initial);
  window.studyHubShowCategory=tab=>showDirectory(tab);
  window.studyHubOpenSection=(tab,match)=>{showDirectory(tab);const p=panels.find(x=>x.dataset.tab===tab&&match(titleOf(x)));if(p)openPanel(p);};
  window.studyHubOpenPanelByTitle=match=>{const p=panels.find(x=>match(titleOf(x)));if(!p)return false;showDirectory(p.dataset.tab);openPanel(p);return true;};
})();


let currentUser=null,isSignUp=false,tasks=[],notes=[],sessions=[],flashcards=[],groups=[],quizQuestions=[],quizIndex=0,quizScore=0,quizTopic="Science",timerSeconds=1500,timerInterval=null,timerRunning=false;
let activeStudyGroup=null,studyGroupChatChannel=null;
const formulas=[["Speed","speed = distance ÷ time","Physics"],["Density","density = mass ÷ volume","Physics"],["Force","F = m × a","Physics"],["Work","W = force × displacement","Physics"],["Ohm's law","V = I × R","Physics"],["Rectangle area","A = length × breadth","Mathematics"],["Triangle area","A = ½ × base × height","Mathematics"],["Circle circumference","C = 2πr","Mathematics"],["Circle area","A = πr²","Mathematics"],["Pythagoras theorem","a² + b² = c²","Mathematics"],["Simple interest","SI = (P × R × T) ÷ 100","Mathematics"],["Average","sum of values ÷ number of values","Mathematics"]];
const quizBank={
 Science:[["Which gas do plants absorb during photosynthesis?",["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],1],["What is the SI unit of force?",["Joule","Watt","Newton","Pascal"],2],["Which cell part controls its activities?",["Nucleus","Cell wall","Vacuole","Cytoplasm"],0],["Which planet is called the Red Planet?",["Venus","Mars","Jupiter","Mercury"],1],["What is water's boiling point at sea level?",["50°C","80°C","100°C","120°C"],2]],
 Mathematics:[["What is 12 × 8?",["86","96","108","88"],1],["What is the square of 9?",["18","72","81","99"],2],["What is ¾ as a decimal?",["0.25","0.5","0.75","1.25"],2],["A triangle's angles add up to?",["90°","180°","270°","360°"],1],["Square perimeter with side 5 cm?",["10 cm","15 cm","20 cm","25 cm"],2]],
 "General Knowledge":[["What is Kerala's capital?",["Kochi","Kozhikode","Thiruvananthapuram","Thrissur"],2],["Which is the largest ocean?",["Atlantic","Indian","Arctic","Pacific"],3],["Which is India's national animal?",["Lion","Tiger","Elephant","Peacock"],1],["How many colours are traditionally in a rainbow?",["5","6","7","8"],2],["Which planet is largest?",["Earth","Saturn","Jupiter","Neptune"],2]]
};
function notify(s){const el=$("toast");el.textContent=s;el.classList.add("show");clearTimeout(window.studyToast);window.studyToast=setTimeout(()=>el.classList.remove("show"),2700);}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function showAuth(){$("auth-view").classList.remove("hidden");$("app-view").classList.add("hidden");$("logout-btn").classList.add("hidden");$("profile-btn")?.classList.add("hidden");$("plus-btn")?.classList.add("hidden");$("user-email").textContent="";}
function showApp(){$("auth-view").classList.add("hidden");$("app-view").classList.remove("hidden");$("logout-btn").classList.remove("hidden");$("profile-btn")?.classList.remove("hidden");$("plus-btn")?.classList.remove("hidden");$("user-email").textContent=currentUser?.email||"";$("today-label").textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());window.studyHubShowCategory?.("home");window.scrollTo({top:0,behavior:"instant"});}
async function getRows(table,order="created_at"){const {data,error}=await db.from(table).select("*").order(order,{ascending:false});if(error)throw error;return data||[];}
async function refreshAll(){try{[tasks,notes,sessions,flashcards]=await Promise.all([getRows("study_tasks"),getRows("study_notes"),getRows("study_sessions","starts_at"),getRows("study_flashcards")]);renderTasks();renderNotes();renderSessions();renderFlashcards();await loadGroups();await refreshProgress();}catch(e){notify("Could not load some data: "+e.message);}}
function renderTasks(){ $("open-count").textContent=tasks.filter(x=>!x.completed).length;$("done-count").textContent=tasks.filter(x=>x.completed).length;const host=$("task-list");host.replaceChildren();if(!tasks.length)host.append(el("p","empty-state","No tasks yet. Add your first task above."));tasks.forEach(t=>{const row=el("div","item"+(t.completed?" done":"")),check=el("input","check-button"),main=el("div","item-main"),title=el("div","item-title",t.title),pr=el("span","priority "+t.priority,t.priority),del=el("button","icon-button","Delete");check.type="checkbox";check.checked=t.completed;check.addEventListener("change",()=>updateTask(t.id,{completed:check.checked}));title.append(pr);main.append(title,el("div","item-meta",[t.subject,t.due_date?"Due "+new Date(t.due_date+"T00:00:00").toLocaleDateString():""].filter(Boolean).join(" • ")||"No subject or due date"));del.addEventListener("click",()=>deleteRow("study_tasks",t.id,async()=>{tasks=await getRows("study_tasks");renderTasks();await refreshProgress();}));row.append(check,main,del);host.append(row);});}
function renderNotes(){$("note-count").textContent=notes.length;const host=$("note-list");host.replaceChildren();if(!notes.length)host.append(el("p","empty-state","No notes saved yet."));notes.forEach(n=>{const row=el("div","item"),main=el("div","item-main"),del=el("button","icon-button","Delete");main.append(el("div","item-title",n.title),el("div","item-meta",n.content||"Empty note"));if(n.subject||(n.tags||[]).length)main.append(el("div","item-meta",[n.subject,(n.tags||[]).join(", ")].filter(Boolean).join(" • ")));del.addEventListener("click",()=>deleteRow("study_notes",n.id,async()=>{notes=await getRows("study_notes");renderNotes();}));row.append(main,del);host.append(row);});}
function renderSessions(){const host=$("session-list");host.replaceChildren();if(!sessions.length)host.append(el("p","empty-state","No study sessions planned yet."));sessions.forEach(s=>{const row=el("div","item"),main=el("div","item-main"),del=el("button","icon-button","Delete"),a=new Date(s.starts_at),b=new Date(s.ends_at);main.append(el("div","item-title",s.subject),el("div","item-meta",a.toLocaleString([],{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})+" – "+b.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})));del.addEventListener("click",()=>deleteRow("study_sessions",s.id,async()=>{sessions=await getRows("study_sessions","starts_at");renderSessions();}));row.append(main,del);host.append(row);});}
function renderFlashcards(){const host=$("flashcard-list");host.replaceChildren();if(!flashcards.length)host.append(el("p","empty-state","Your flashcards will appear here."));flashcards.forEach(c=>{const card=el("div","flashcard"),back=el("p","item-meta","Tap the card to reveal the answer"),del=el("button","icon-button","Delete");card.append(el("strong","",c.front),back);card.addEventListener("click",()=>{back.hidden=!back.hidden;back.textContent=c.back;});del.addEventListener("click",e=>{e.stopPropagation();deleteRow("study_flashcards",c.id,async()=>{flashcards=await getRows("study_flashcards");renderFlashcards();});});card.append(del);host.append(card);});}
async function deleteRow(table,id,reload){if(!confirm("Delete this item?"))return;const {error}=await db.from(table).delete().eq("id",id);if(error){notify(error.message);return;}await reload();notify("Deleted.");}
async function updateTask(id,changes){const {error}=await db.from("study_tasks").update(changes).eq("id",id);if(error){notify(error.message);return;}tasks=await getRows("study_tasks");renderTasks();await refreshProgress();}
$("switch-auth").addEventListener("click",()=>{isSignUp=!isSignUp;$("auth-title").textContent=isSignUp?"Create account":"Sign in";$("auth-subtitle").textContent=isSignUp?"Create your private study space.":"Continue where you left off.";$("auth-submit").textContent=isSignUp?"Create account":"Sign in";$("switch-copy").textContent=isSignUp?"Already have an account?":"New to StudyHub?";$("switch-auth").textContent=isSignUp?"Sign in":"Create account";$("password").autocomplete=isSignUp?"new-password":"current-password";$("auth-message").textContent="";});
$("auth-form").addEventListener("submit",async e=>{e.preventDefault();const b=$("auth-submit"),msg=$("auth-message");b.disabled=true;msg.classList.remove("error");msg.textContent="Connecting securely…";let timeoutId;try{const email=$("email").value.trim(),password=$("password").value;const authRequest=isSignUp?db.auth.signUp({email,password}):db.auth.signInWithPassword({email,password});const result=await Promise.race([authRequest,new Promise((_,reject)=>{timeoutId=setTimeout(()=>reject(new Error("Connection is taking too long. Check your internet and try again.")),18000);})]);if(result.error)throw result.error;const {data}=result;if(isSignUp&&!data.session){msg.textContent="Account created. Check your email for the confirmation link, then sign in.";}else{currentUser=data.user;msg.textContent="";showApp();}}catch(err){msg.textContent=err.message||"Something went wrong. Please try again.";msg.classList.add("error");}finally{clearTimeout(timeoutId);b.disabled=false;}});
$("profile-btn")?.addEventListener("click",()=>{const communityTab=document.querySelector("#studyhub-tabs [data-tab=\"community\"]");if(communityTab)communityTab.click();setTimeout(()=>{$("c3-profile-form")?.scrollIntoView({behavior:"smooth",block:"center"});$("c3-username")?.focus({preventScroll:true});},350);});
$("logout-btn").addEventListener("click",async()=>{if(timerInterval)clearInterval(timerInterval);const {error}=await db.auth.signOut();if(error){notify(error.message);return;}currentUser=null;showAuth();notify("Signed out.");});
$("task-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_tasks").insert({user_id:currentUser.id,title:$("task-title").value.trim(),subject:$("task-subject").value.trim(),due_date:$("task-due").value||null,priority:$("task-priority").value});if(error){notify(error.message);return;}e.target.reset();tasks=await getRows("study_tasks");renderTasks();await refreshProgress();notify("Task added.");});
$("note-form").addEventListener("submit",async e=>{e.preventDefault();const tags=$("note-tags").value.split(",").map(x=>x.trim()).filter(Boolean);const {error}=await db.from("study_notes").insert({user_id:currentUser.id,title:$("note-title").value.trim(),subject:$("note-subject").value.trim(),tags,content:$("note-content").value.trim()});if(error){notify(error.message);return;}e.target.reset();notes=await getRows("study_notes");renderNotes();notify("Note saved.");});
$("session-form").addEventListener("submit",async e=>{e.preventDefault();const a=$("session-start").value,b=$("session-end").value;if(!a||!b||new Date(b)<=new Date(a)){notify("Choose an end time after the start time.");return;}const {error}=await db.from("study_sessions").insert({user_id:currentUser.id,subject:$("session-subject").value.trim(),starts_at:new Date(a).toISOString(),ends_at:new Date(b).toISOString()});if(error){notify(error.message);return;}e.target.reset();sessions=await getRows("study_sessions","starts_at");renderSessions();notify("Study session added.");});

const calculatorDisplay=$("study-calculator-display");
const calculatorStatus=$("study-calculator-status");
let calculatorExpression="";
let calculatorFresh=true;
function renderCalculator(){calculatorDisplay.value=calculatorExpression||"0";}
document.querySelector(".study-calculator-grid").addEventListener("click",event=>{
 const button=event.target.closest("button[data-calc]");if(!button)return;
 const key=button.dataset.calc;
 if(key==="clear"){calculatorExpression="";calculatorFresh=true;calculatorStatus.textContent="Cleared";renderCalculator();return;}
 if(key==="back"){calculatorExpression=calculatorExpression.slice(0,-1);calculatorFresh=false;renderCalculator();return;}
 if(key==="="){
  if(!calculatorExpression)return;
  if(!/^[0-9+*/().%\s-]+$/.test(calculatorExpression)){calculatorStatus.textContent="Invalid expression";return;}
  try{const result=Function('"use strict";return ('+calculatorExpression+')')();if(!Number.isFinite(result))throw new Error("Math error");calculatorExpression=String(Number(result.toPrecision(12)));calculatorStatus.textContent="Result";calculatorFresh=true;renderCalculator();}
  catch(error){calculatorStatus.textContent="Check the expression";}return;
 }
 if(key==="sqrt"){const value=Number(calculatorExpression);if(!calculatorExpression||value<0||!Number.isFinite(value)){calculatorStatus.textContent="Enter a non-negative number first";return;}calculatorExpression=String(Number(Math.sqrt(value).toPrecision(12)));calculatorStatus.textContent="Square root";calculatorFresh=true;renderCalculator();return;}
 if(key==="percent"){const match=calculatorExpression.match(/(\d+(?:\.\d+)?)$/);if(match){calculatorExpression=calculatorExpression.slice(0,-match[1].length)+String(Number(match[1])/100);renderCalculator();}return;}
 if(key==="sign"){const value=Number(calculatorExpression);if(calculatorExpression&&Number.isFinite(value)){calculatorExpression=String(-value);renderCalculator();}return;}
 if(key==="**"){const value=Number(calculatorExpression);if(calculatorExpression&&Number.isFinite(value)){calculatorExpression=String(value*value);calculatorStatus.textContent="Squared";calculatorFresh=true;renderCalculator();}return;}
 if(calculatorFresh&&/^[0-9.]$/.test(key)){calculatorExpression="";calculatorFresh=false;}
 if(key==="."&&calculatorExpression.split(/[+*/()%-]/).pop().includes("."))return;
 calculatorExpression+=key;calculatorFresh=false;calculatorStatus.textContent="";renderCalculator();
});
const multiplicationButton=$("mult-table-generate");
multiplicationButton.addEventListener("click",()=>{
 const number=Number($("mult-table-number").value),limit=Number($("mult-table-limit").value),host=$("mult-table-result");
 if(!Number.isInteger(number)||number<1||number>30||!Number.isInteger(limit)||limit<1||limit>20){host.textContent="Choose a table from 1–30 and a limit from 1–20.";return;}
 const table=document.createElement("div");table.className="multiplication-table-grid";
 for(let i=1;i<=limit;i++){const line=el("div","multiplication-row",number+" × "+i+" = "+(number*i));table.append(line);}
 host.replaceChildren(table);
});
const alphabetSets={
 english:{name:"English alphabet",letters:"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")},
 malayalam:{name:"Malayalam അക്ഷരമാല",letters:"അ ആ ഇ ഈ ഉ ഊ ഋ എ ഏ ഐ ഒ ഓ ഔ അം അഃ ക ഖ ഗ ഘ ങ ച ഛ ജ ഝ ഞ ട ഠ ഡ ഢ ണ ത ഥ ദ ധ ന പ ഫ ബ ഭ മ യ ര ല വ ശ ഷ സ ഹ ള ഴ റ".split(" ")},
 hindi:{name:"हिन्दी वर्णमाला",letters:"अ आ इ ई उ ऊ ऋ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह".split(" ")},
 tamil:{name:"தமிழ் எழுத்துக்கள்",letters:"அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ ஃ க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன".split(" ")},
 telugu:{name:"తెలుగు వర్ణమాల",letters:"అ ఆ ఇ ఈ ఉ ఊ ఋ ఎ ఏ ఐ ఒ ఓ ఔ అం అః క ఖ గ ఘ ఙ చ ఛ జ ఝ ఞ ట ఠ డ ఢ ణ త థ ద ధ న ప ఫ బ భ మ య ర ల వ శ ష స హ ళ క్ష".split(" ")},
 kannada:{name:"ಕನ್ನಡ ವರ್ಣಮಾಲೆ",letters:"ಅ ಆ ಇ ಈ ಉ ಊ ಋ ಎ ಏ ಐ ಒ ಓ ಔ ಅಂ ಅಃ ಕ ಖ ಗ ಘ ಙ ಚ ಛ ಜ ಝ ಞ ಟ ಠ ಡ ಢ ಣ ತ ಥ ದ ಧ ನ ಪ ಫ ಬ ಭ ಮ ಯ ರ ಲ ವ ಶ ಷ ಸ ಹ ಳ ಕ್ಷ".split(" ")},
 bengali:{name:"বাংলা বর্ণমালা",letters:"অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ".split(" ")},
 arabic:{name:"الأبجدية العربية",letters:"ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ")},
 urdu:{name:"اردو حروفِ تہجی",letters:"ا ب پ ت ٹ ث ج چ ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن ں و ہ ھ ء ی ے".split(" ")},
 sanskrit:{name:"संस्कृत वर्णमाला",letters:"अ आ इ ई उ ऊ ऋ ॠ ऌ ए ऐ ओ औ अं अः क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह".split(" ")},
 french:{name:"Français — alphabet français",wiki:"fr",letters:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z".split(" ")},spanish:{name:"Español — alfabeto español",wiki:"es",letters:"A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z".split(" ")},german:{name:"Deutsch — deutsches Alphabet",wiki:"de",letters:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü".split(" ")},italian:{name:"Italiano — alfabeto italiano",wiki:"it",letters:"A B C D E F G H I L M N O P Q R S T U V Z".split(" ")},portuguese:{name:"Português — alfabeto português",wiki:"pt",letters:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z".split(" ")},russian:{name:"Русский — кириллица",wiki:"ru",letters:"А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я".split(" ")},greek:{name:"Ελληνικά — ελληνικό αλφάβητο",wiki:"el",letters:"Α Β Γ Δ Ε Ζ Η Θ Ι Κ Λ Μ Ν Ξ Ο Π Ρ Σ Τ Υ Φ Χ Ψ Ω".split(" ")},japanese:{name:"日本語 — ひらがな (Hiragana)",wiki:"ja",letters:"あ い う え お か き く け こ さ し す せ そ た ち つ て と な に ぬ ね の は ひ ふ へ ほ ま み む め も や ゆ よ ら り る れ ろ わ を ん".split(" ")},korean:{name:"한국어 — 한글 syllable examples",wiki:"ko",letters:"가 나 다 라 마 바 사 아 자 차 카 타 파 하".split(" ")},chinese:{name:"中文 — 常用汉字 (Chinese characters, not an alphabet)",wiki:"zh",letters:"一 人 大 小 山 水 火 木 日 月 天 地 中 国 学 生 文 字 书".split(" ")},turkish:{name:"Türkçe — Türk alfabesi",wiki:"tr",letters:"A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z".split(" ")},indonesian:{name:"Bahasa Indonesia — alfabet",wiki:"id",letters:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z".split(" ")},dutch:{name:"Nederlands — alfabet",wiki:"nl",letters:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z".split(" ")},polish:{name:"Polski — alfabet polski",wiki:"pl",letters:"A Ą B C Ć D E Ę F G H I J K L Ł M N Ń O Ó P R S Ś T U W Y Z Ź Ż".split(" ")},ukrainian:{name:"Українська — абетка",wiki:"uk",letters:"А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я".split(" ")},hebrew:{name:"עברית — האלפבית העברי",wiki:"he",letters:"א ב ג ד ה ו ז ח ט י כ ל מ נ ס ע פ צ ק ר ש ת".split(" ")},persian:{name:"فارسی — الفبای فارسی",wiki:"fa",letters:"ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی".split(" ")},swahili:{name:"Kiswahili — alfabeti",wiki:"sw",letters:"A B C D E F G H I J K L M N O P R S T U V W Y Z".split(" ")}
};
const alphabetWords={
 english:{
 A:["Apple","Ant","Airplane"],B:["Ball","Book","Bird"],C:["Cat","Car","Cake"],D:["Dog","Door","Duck"],E:["Elephant","Egg","Earth"],F:["Fish","Flower","Fan"],G:["Goat","Garden","Grapes"],H:["House","Hat","Horse"],I:["Ice","Ink","Island"],J:["Jug","Jam","Jelly"],K:["Kite","King","Key"],L:["Lion","Leaf","Lamp"],M:["Mango","Moon","Monkey"],N:["Nest","Nose","Nurse"],O:["Orange","Owl","Ocean"],P:["Parrot","Pen","Pencil"],Q:["Queen"," क्विल","Question"],R:["Rabbit","Rose","River"],S:["Sun","Star","School"],T:["Tiger","Tree","Train"],U:["Umbrella","Unicorn","Uniform"],V:["Van","Violin","Village"],W:["Water","Watch","Whale"],X:["Xylophone","X-ray"],Y:["Yak","Yellow","Yarn"],Z:["Zebra","Zero","Zoo"]
 },
 malayalam:{
 "അ":["അമ്മ","അച്ഛൻ","അരി"],"ആ":["ആന","ആകാശം","ആട്"],"ഇ":["ഇല","ഇടി","ഇഞ്ചി"],"ഈ":["ഈച്ച","ഈണം"],"ഉ":["ഉപ്പ്","ഉറുമ്പ്","ഉടുപ്പ്"],"ഊ":["ഊഞ്ഞാൽ","ഊണ്"],"എ":["എലി","എണ്ണ"],"ഏ":["ഏണി","ഏലം"],"ഐ":["ഐക്യം"],"ഒ":["ഒട്ടകം","ഒല"],"ഓ":["ഓണം","ഓല"],"ഔ":["ഔഷധം"],"ക":["കാക്ക","കലം","കുടം"],"ഖ":["ഖനി"],"ഗ":["ഗാനം","ഗജം"],"ച":["ചക്ക","ചന്ദ്രൻ","ചെടി"],"ജ":["ജലം","ജാലകം"],"ട":["ടയർ"],"ത":["താമര","തത്ത","തേൻ"],"ദ":["ദിവസം","ദീപം"],"ന":["നരി","നദി","നക്ഷത്രം"],"പ":["പൂവ്","പഴം","പട്ടം"],"ബ":["ബലൂൺ","ബസ്"],"മ":["മരം","മയിൽ","മഴ"],"യ":["യാത്ര"],"ര":["രാജാവ്","രഥം"],"ല":["ലഡ്ഡു"],"വ":["വീട്","വാഴ","വെള്ളം"],"ശ":["ശലഭം"],"സ":["സിംഹം","സൂര്യൻ"],"ഹ":["ഹംസം"]
 },
 hindi:{"अ":["अनार","अनाज"],"आ":["आम","आकाश"],"इ":["इमली"],"ई":["ईंट"],"उ":["उल्लू"],"क":["कमल","किताब"],"ख":["खरगोश"],"ग":["गमला","गाय"],"च":["चम्मच","चाँद"],"ज":["जहाज"],"त":["तरबूज"],"द":["दवा"],"न":["नल"],"प":["पतंग","पानी"],"म":["मछली","मोर"],"र":["रथ"],"स":["सूरज","सेब"]},
 tamil:{"அ":["அம்மா","அணில்"],"ஆ":["ஆடு","ஆமை"],"இ":["இலை"],"ஈ":["ஈ"],"உ":["உப்பு"],"எ":["எலி"],"ஏ":["ஏணி"],"க":["கடல்","கனி"],"ச":["சங்கு","சிங்கம்"],"த":["தாமரை"],"ந":["நரி"],"ப":["பல்","பூ"],"ம":["மரம்","மலர்"],"வ":["வானம்","வீடு"]},
 telugu:{"అ":["అమ్మ","అరటి"],"ఆ":["ఆవు","ఆకాశం"],"ఇ":["ఇల్లు"],"ఉ":["ఉడుత"],"క":["కలము","కుక్క"],"గ":["గది"],"చ":["చేప"],"త":["తల"],"ప":["పండు"],"మ":["మామిడి"]},
 kannada:{"ಅ":["ಅಮ್ಮ","ಅಕ್ಕ"],"ಆ":["ಆನೆ","ಆಕಾಶ"],"ಇ":["ಇಲಿ"],"ಉ":["ಉಪ್ಪು"],"ಕ":["ಕಮಲ","ಕಾಯಿ"],"ಗ":["ಗಿಡ"],"ಚ":["ಚಂದ್ರ"],"ಮ":["ಮನೆ","ಮರ"]},
 bengali:{"অ":["অজগর"],"আ":["আম"],"ই":["ইলিশ"],"উ":["উট"],"ক":["কলম","কমল"],"গ":["গরু"],"ম":["মাছ"],"ব":["বই"]},
 arabic:{"ا":["أسد","أرنب"],"ب":["باب","بطة"],"ت":["تفاح"],"ث":["ثعلب"],"ج":["جمل"],"ح":["حصان"],"خ":["خبز"],"د":["دب"],"ر":["رمان"],"س":["سمك"],"م":["موز"],"ن":["نجم"]},
 urdu:{"ا":["انار","آم"],"ب":["بکری"],"پ":["پانی"],"ت":["تتلی"],"ج":["جہاز"],"خ":["خرگوش"],"م":["مچھلی"],"ن":["نمک"]},
 sanskrit:{"अ":["अग्निः","अश्वः"],"आ":["आकाशः"],"इ":["इन्दुः"],"उ":["उदकम्"],"क":["कमलम्","कपोतः"],"ग":["गजः"],"न":["नदी"],"प":["पुष्पम्"],"म":["माता"],"व":["वृक्षः"]}
};
function renderAlphabet(){
 const key=$("alphabet-language").value,set=alphabetSets[key],host=$("alphabet-grid");
 $("alphabet-language-name").textContent=set.name+" — tap a letter to see words";
 host.replaceChildren();
 set.letters.forEach((letter,index)=>{
  const cell=el("button","alphabet-letter",letter);cell.type="button";cell.dataset.letter=letter;cell.title="Show words beginning with "+letter;cell.setAttribute("aria-label","Show words beginning with "+letter);host.append(cell);
 });
 $("alphabet-words-title").textContent="Choose a letter";
 $("alphabet-words-list").textContent="Words will appear here.";
}
$("alphabet-grid").addEventListener("click",async e=>{
 const cell=e.target.closest("button[data-letter]");if(!cell)return;
 const letter=cell.dataset.letter,key=$("alphabet-language").value,set=alphabetSets[key];
 $("alphabet-grid").querySelectorAll(".alphabet-letter").forEach(x=>x.classList.toggle("selected",x===cell));
 $("alphabet-words-title").textContent=letter+" — words";
 const host=$("alphabet-words-list");host.textContent="Finding words…";
 const local=alphabetWords[key]?.[letter]||[];let found=[];
 try{const url="https://"+(set.wiki||key)+".wiktionary.org/w/api.php?action=query&list=allpages&apprefix="+encodeURIComponent(letter)+"&aplimit=18&format=json&origin=*";const response=await fetch(url);if(response.ok){const data=await response.json();found=(data?.query?.allpages||[]).map(x=>x.title).filter(x=>x&&!x.includes(":")&&x.toLocaleLowerCase().startsWith(letter.toLocaleLowerCase()));}}catch(_){}
 const words=[...new Set([...local,...found])].slice(0,24);host.replaceChildren();
 if(!words.length){host.append(el("p","empty-state","No dictionary entries were returned for this letter. Try another letter or check your internet connection."));}
 else{words.forEach(word=>host.append(el("div","alphabet-word",word)));host.append(el("p","item-meta","Examples from the language dictionary. Some letters may have fewer common words."));}
});
$("alphabet-language").addEventListener("change",renderAlphabet);
renderAlphabet();
$("dictionary-form").addEventListener("submit",async e=>{e.preventDefault();const word=$("dictionary-word").value.trim(),host=$("dictionary-result");host.textContent="Looking up…";try{const r=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(word)),d=await r.json();if(!r.ok||!Array.isArray(d))throw new Error(d.message||"No definition found.");host.replaceChildren(el("div","dictionary-word-title",d[0].word||word),el("div","dictionary-phonetic",d[0].phonetic||""));(d[0].meanings||[]).slice(0,4).forEach(m=>{const sec=el("div","dictionary-meaning");sec.append(el("strong","",m.partOfSpeech||"Meaning"));(m.definitions||[]).slice(0,3).forEach(x=>{sec.append(el("p","",x.definition||""));if(x.example)sec.append(el("p","dictionary-example","Example: "+x.example));});host.append(sec);});}catch(err){host.textContent=err.message||"Dictionary lookup failed."; }});
$("flashcard-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_flashcards").insert({user_id:currentUser.id,front:$("card-front").value.trim(),back:$("card-back").value.trim()});if(error){notify(error.message);return;}e.target.reset();flashcards=await getRows("study_flashcards");renderFlashcards();notify("Flashcard saved.");});
function showQuiz(){quizTopic=$("quiz-topic").value;quizQuestions=quizBank[quizTopic].map(x=>({q:x[0],opts:x[1],answer:x[2]}));quizIndex=0;quizScore=0;nextQuizQuestion();}
function nextQuizQuestion(){const host=$("quiz-area");host.replaceChildren();if(quizIndex>=quizQuestions.length){host.append(el("p","item-title","Quiz complete: "+quizScore+"/"+quizQuestions.length));const save=el("button","button button-primary","Save score");save.addEventListener("click",async()=>{const {error}=await db.from("study_quiz_attempts").insert({user_id:currentUser.id,topic:quizTopic,score:quizScore,total:quizQuestions.length});if(error){notify(error.message);return;}save.disabled=true;save.textContent="Saved";await refreshProgress();notify("Quiz score saved.");});host.append(save);return;}const q=quizQuestions[quizIndex],wrap=el("div","quiz-question"),form=el("form","entry-form");wrap.append(el("div","item-meta","Question "+(quizIndex+1)+" of "+quizQuestions.length),el("p","",q.q));q.opts.forEach((v,i)=>{const label=el("label","quiz-option"),radio=el("input");radio.type="radio";radio.name="quiz-answer";radio.value=i;radio.required=true;label.append(radio,document.createTextNode(v));form.append(label);});const btn=el("button","button button-primary","Next");btn.type="submit";form.append(btn);form.addEventListener("submit",e=>{e.preventDefault();const choice=Number(new FormData(form).get("quiz-answer"));if(choice===q.answer)quizScore++;quizIndex++;nextQuizQuestion();});wrap.append(form);host.append(wrap);}
$("start-quiz").addEventListener("click",showQuiz);
function renderFormulas(filter=""){const host=$("formula-list");host.replaceChildren();formulas.filter(f=>f.join(" ").toLowerCase().includes(filter.toLowerCase())).forEach(f=>{const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-title",f[0]),el("div","item-meta",f[1]+" • "+f[2]));row.append(main);host.append(row);});if(!host.children.length)host.append(el("p","empty-state","No matching formula."));}
$("formula-search").addEventListener("input",e=>renderFormulas(e.target.value));renderFormulas();
$("ml-dictionary-form").addEventListener("submit",async e=>{e.preventDefault();const word=$("ml-word").value.trim(),host=$("ml-result");host.textContent="Translating…";try{const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(word)+"&langpair=en|ml"),d=await r.json(),meaning=d?.responseData?.translatedText;if(!meaning||d.responseStatus!==200)throw new Error("No translation available. Try another word.");host.replaceChildren(el("div","dictionary-word-title",meaning),el("p","item-meta","English: "+word+" • Malayalam translation"));}catch(err){host.textContent=err.message||"Translation failed. Check your connection."; }});
function drawTimer(){$("timer-display").textContent=String(Math.floor(timerSeconds/60)).padStart(2,"0")+":"+String(timerSeconds%60).padStart(2,"0");}
$("timer-start").addEventListener("click",()=>{if(timerRunning){clearInterval(timerInterval);timerRunning=false;$("timer-start").textContent="Resume";return;}timerRunning=true;$("timer-start").textContent="Pause";timerInterval=setInterval(async()=>{timerSeconds--;drawTimer();if(timerSeconds<=0){clearInterval(timerInterval);timerRunning=false;timerSeconds=1500;$("timer-start").textContent="Start";drawTimer();const {error}=await db.from("study_focus_sessions").insert({user_id:currentUser.id,duration_seconds:1500});if(error)notify(error.message);else{notify("Focus session completed!");await refreshProgress();}}},1000);});
$("timer-reset").addEventListener("click",()=>{clearInterval(timerInterval);timerRunning=false;timerSeconds=1500;$("timer-start").textContent="Start";drawTimer();});

async function loadGroups(){
 const {data,error}=await db.from("study_group_members").select("group_id,study_groups(id,name,join_code)").order("joined_at",{ascending:false});
 if(error)throw error;
 groups=(data||[]).map(x=>x.study_groups).filter(Boolean);
 const host=$("group-list");host.replaceChildren();
 if(!groups.length)host.append(el("p","empty-state","Create a group or join with an invite code."));
 groups.forEach(g=>{
  const card=el("div","group-card"),main=el("div","item-main"),code=el("div","item-meta","Invite code: "+g.join_code);
  main.append(el("div","item-title",g.name),code);
  const enter=el("button","button button-primary group-enter-button","Enter Group");enter.type="button";enter.addEventListener("click",()=>openStudyGroupChat(g));
  const tools=el("details","group-tools"),summary=el("summary","","Group workspace · tasks, resources & events");tools.append(summary);
  const taskBox=el("section","group-tool-box"),taskForm=el("form","entry-form"),taskTitle=el("input"),taskDetails=el("input"),taskDue=el("input"),taskAdd=el("button","button button-primary","Add group task"),taskList=el("div","item-list");
  taskBox.append(el("h3","","Shared task board"));taskTitle.placeholder="Task title";taskTitle.maxLength=140;taskTitle.required=true;taskDetails.placeholder="Details (optional)";taskDetails.maxLength=1000;taskDue.type="date";taskDue.setAttribute("aria-label","Task due date");taskAdd.type="submit";taskForm.append(taskTitle,taskDetails,taskDue,taskAdd);taskBox.append(taskForm,taskList);
  taskForm.addEventListener("submit",async e=>{e.preventDefault();taskAdd.disabled=true;const {error}=await db.from("study_group_tasks").insert({group_id:g.id,created_by:currentUser.id,title:taskTitle.value.trim(),details:taskDetails.value.trim(),due_date:taskDue.value||null});taskAdd.disabled=false;if(error){notify(error.message);return;}taskForm.reset();await loadGroupTasks(g.id,taskList);});
  const resourceBox=el("section","group-tool-box"),resourceForm=el("form","entry-form"),resourceTitle=el("input"),resourceUrl=el("input"),resourceSubject=el("input"),resourceAdd=el("button","button button-primary","Share resource"),resourceList=el("div","item-list");
  resourceBox.append(el("h3","","Shared resources"));resourceTitle.placeholder="Resource title";resourceTitle.maxLength=120;resourceTitle.required=true;resourceUrl.type="url";resourceUrl.placeholder="https://...";resourceUrl.maxLength=1000;resourceUrl.required=true;resourceSubject.placeholder="Subject (optional)";resourceSubject.maxLength=60;resourceAdd.type="submit";resourceForm.append(resourceTitle,resourceUrl,resourceSubject,resourceAdd);resourceBox.append(resourceForm,resourceList);
  resourceForm.addEventListener("submit",async e=>{e.preventDefault();let url;try{url=new URL(resourceUrl.value.trim());}catch{notify("Enter a valid web link.");return;}if(!["http:","https:"].includes(url.protocol)){notify("Only http and https links are allowed.");return;}resourceAdd.disabled=true;const {error}=await db.from("study_group_resources").insert({group_id:g.id,shared_by:currentUser.id,title:resourceTitle.value.trim(),url:url.href,subject:resourceSubject.value.trim()});resourceAdd.disabled=false;if(error){notify(error.message);return;}resourceForm.reset();await loadGroupResources(g.id,resourceList);});
  const eventBox=el("section","group-tool-box"),eventForm=el("form","entry-form"),eventTitle=el("input"),eventDetails=el("input"),eventTime=el("input"),eventAdd=el("button","button button-primary","Add group event"),eventList=el("div","item-list");
  eventBox.append(el("h3","","Group events & study meets"));eventTitle.placeholder="Event or study session title";eventTitle.maxLength=120;eventTitle.required=true;eventDetails.placeholder="Details (optional)";eventDetails.maxLength=1000;eventTime.type="datetime-local";eventTime.required=true;eventAdd.type="submit";eventForm.append(eventTitle,eventDetails,eventTime,eventAdd);eventBox.append(eventForm,eventList);
  eventForm.addEventListener("submit",async e=>{e.preventDefault();const starts=new Date(eventTime.value);if(!eventTime.value||Number.isNaN(starts.getTime())||starts.getTime()<Date.now()-60000){notify("Choose a future date and time.");return;}eventAdd.disabled=true;const {error}=await db.from("study_group_events").insert({group_id:g.id,created_by:currentUser.id,title:eventTitle.value.trim(),details:eventDetails.value.trim(),starts_at:starts.toISOString()});eventAdd.disabled=false;if(error){notify(error.message);return;}eventForm.reset();await loadGroupEvents(g.id,eventList);});
  tools.append(taskBox,resourceBox,eventBox);card.append(main,enter,tools);host.append(card);
  loadGroupTasks(g.id,taskList);loadGroupResources(g.id,resourceList);loadGroupEvents(g.id,eventList);
 });
}
async function loadGroupChatMessages(groupId,host){
 if(!host||!activeStudyGroup||activeStudyGroup.id!==groupId)return;
 const wasNearBottom=host.scrollHeight-host.scrollTop-host.clientHeight<100;
 const {data,error}=await db.from("study_group_posts").select("id,user_id,message,created_at").eq("group_id",groupId).order("created_at",{ascending:true}).limit(100);
 host.replaceChildren();
 if(error){host.append(el("p","item-meta","Group chat unavailable: "+error.message));return;}
 const rows=data||[],profiles=await c3Profiles(rows.map(m=>m.user_id).filter(Boolean)).catch(()=>[]),byId=new Map(profiles.map(p=>[p.user_id,p]));
 if(!rows.length)host.append(el("p","empty-state","No messages yet. Start the group conversation."));
 rows.forEach(m=>{
  const profile=byId.get(m.user_id),row=el("article","community-message"+(m.user_id===currentUser.id?" mine":""));
  const header=el("div","community-message-header");
  header.append(el("span","community-username","@"+(profile?.username||"student")));
  header.append(el("span","community-display-name",profile?.display_name||(m.user_id===currentUser.id?"You":"StudyHub student")));
  header.append(el("time","community-message-time",new Date(m.created_at).toLocaleString()));
  row.append(header,el("div","community-message-body",m.message));
  const actions=el("div","community-message-actions"),report=el("button","icon-button","Report");
  report.type="button";report.addEventListener("click",()=>c3Report("group_post",m.id));actions.append(report);
  if(m.user_id===currentUser.id){const remove=el("button","icon-button","Delete");remove.type="button";remove.addEventListener("click",async()=>{if(!confirm("Delete this group message?"))return;const {error}=await db.from("study_group_posts").delete().eq("id",m.id).eq("user_id",currentUser.id);if(error)notify(error.message);else await loadGroupChatMessages(groupId,host);});actions.append(remove);}
  row.append(actions);host.append(row);
 });
 if(wasNearBottom||rows.length===1)host.scrollTop=host.scrollHeight;
}
async function openStudyGroupChat(group){
 activeStudyGroup=group;
 const list=$("group-list"),parent=list.parentElement;
 $("group-create-form").hidden=true;$("group-join-form").hidden=true;list.hidden=true;
 const old=$("study-group-chat-screen");if(old)old.remove();
 const screen=el("section","community-chat-screen group-chat-screen");screen.id="study-group-chat-screen";
 const header=el("header","community-chat-topbar"),back=el("button","community-back-button","←");back.type="button";back.setAttribute("aria-label","Back to study groups");
 const avatar=el("div","community-chat-avatar","◎"),copy=el("div","community-chat-topcopy"),title=el("strong","",group.name),status=el("span","","Connecting…");
 copy.append(title,status);header.append(back,avatar,copy,el("span","community-chat-online-dot",""));
 const subtitle=el("div","community-chat-subtitle","Private group space · Messages are visible to group members");
 const feed=el("div","community-chat community-public-feed");feed.id="study-group-chat-messages";feed.setAttribute("aria-live","polite");
 const form=el("form","community-chat-composer"),label=el("label","community-chat-sr-label","Your group message"),input=el("textarea");input.id="study-group-chat-text";input.rows=1;input.maxLength=2000;input.placeholder="Message this group…";input.required=true;label.htmlFor=input.id;
 const send=el("button","community-send-button","➤");send.type="submit";send.setAttribute("aria-label","Send group message");form.append(label,input,send);
 const safety=el("p","community-chat-safety-note","Keep the conversation focused on learning. Don't share private information.");
 screen.append(header,subtitle,feed,form,safety);parent.append(screen);
 back.addEventListener("click",()=>closeStudyGroupChat());
 form.addEventListener("submit",async e=>{
  e.preventDefault();const message=input.value.trim();if(!message||!activeStudyGroup||activeStudyGroup.id!==group.id)return;
  send.disabled=true;
  const {error}=await db.from("study_group_posts").insert({group_id:group.id,user_id:currentUser.id,message});
  send.disabled=false;if(error){notify(error.message);return;}input.value="";await loadGroupChatMessages(group.id,feed);input.focus();
 });
 await loadGroupChatMessages(group.id,feed);
 if(studyGroupChatChannel)await db.removeChannel(studyGroupChatChannel);
 studyGroupChatChannel=db.channel("study-group-chat-"+group.id)
  .on("postgres_changes",{event:"*",schema:"public",table:"study_group_posts",filter:"group_id=eq."+group.id},()=>loadGroupChatMessages(group.id,feed).catch(()=>{status.textContent="Refresh to see new messages";}))
  .subscribe(state=>{status.textContent=state==="SUBSCRIBED"?"Live group chat":"Connecting…";});
 input.focus({preventScroll:true});
}
async function closeStudyGroupChat(){
 activeStudyGroup=null;
 if(studyGroupChatChannel){await db.removeChannel(studyGroupChatChannel);studyGroupChatChannel=null;}
 const screen=$("study-group-chat-screen");if(screen)screen.remove();
 $("group-create-form").hidden=false;$("group-join-form").hidden=false;$("group-list").hidden=false;
}
async function loadGroupTasks(groupId,host){const {data,error}=await db.from("study_group_tasks").select("id,title,details,due_date,completed,created_by").eq("group_id",groupId).order("created_at",{ascending:false});host.replaceChildren();if(error){host.append(el("p","item-meta","Tasks unavailable: "+error.message));return;}if(!data?.length){host.append(el("p","item-meta","No shared tasks yet."));return;}data.forEach(t=>{const row=el("div","item"+(t.completed?" done":"")),check=el("input","check-button"),main=el("div","item-main"),remove=el("button","icon-button","Delete");check.type="checkbox";check.checked=t.completed;check.setAttribute("aria-label","Mark task complete");check.addEventListener("change",async()=>{check.disabled=true;const {error}=await db.from("study_group_tasks").update({completed:check.checked}).eq("id",t.id);if(error){check.checked=!check.checked;notify(error.message);}else await loadGroupTasks(groupId,host);check.disabled=false;});main.append(el("div","item-title",t.title),el("div","item-meta",[t.details,t.due_date?"Due "+new Date(t.due_date+"T00:00:00").toLocaleDateString():""].filter(Boolean).join(" · ")));row.append(check,main);if(t.created_by===currentUser.id){remove.addEventListener("click",async()=>{const {error}=await db.from("study_group_tasks").delete().eq("id",t.id);if(error)notify(error.message);else await loadGroupTasks(groupId,host);});row.append(remove);}host.append(row);});}
async function loadGroupResources(groupId,host){const {data,error}=await db.from("study_group_resources").select("id,title,url,subject,shared_by,created_at").eq("group_id",groupId).order("created_at",{ascending:false});host.replaceChildren();if(error){host.append(el("p","item-meta","Resources unavailable: "+error.message));return;}if(!data?.length){host.append(el("p","item-meta","No resources shared yet."));return;}data.forEach(r=>{const row=el("div","item"),main=el("div","item-main");let safeUrl=null;try{const parsed=new URL(r.url);if(parsed.protocol==="https:"||parsed.protocol==="http:")safeUrl=parsed.href;}catch{}if(safeUrl){const link=el("a","item-title",r.title);link.href=safeUrl;link.target="_blank";link.rel="noopener noreferrer";main.append(link);}else{main.append(el("div","item-title",r.title+" (link blocked: unsupported URL)"));}main.append(el("div","item-meta",r.subject||"Shared resource"));row.append(main);if(r.shared_by===currentUser.id){const remove=el("button","icon-button","Delete");remove.addEventListener("click",async()=>{const {error}=await db.from("study_group_resources").delete().eq("id",r.id);if(error)notify(error.message);else await loadGroupResources(groupId,host);});row.append(remove);}host.append(row);});}
async function loadGroupEvents(groupId,host){const {data,error}=await db.from("study_group_events").select("id,title,details,starts_at,created_by").eq("group_id",groupId).order("starts_at",{ascending:true});host.replaceChildren();if(error){host.append(el("p","item-meta","Events unavailable: "+error.message));return;}if(!data?.length){host.append(el("p","item-meta","No events scheduled yet."));return;}data.forEach(v=>{const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-title",v.title),el("div","item-meta",new Date(v.starts_at).toLocaleString()+" · "+v.details));row.append(main);if(v.created_by===currentUser.id){const remove=el("button","icon-button","Delete");remove.addEventListener("click",async()=>{const {error}=await db.from("study_group_events").delete().eq("id",v.id);if(error)notify(error.message);else await loadGroupEvents(groupId,host);});row.append(remove);}host.append(row);});}
$("group-create-form").addEventListener("submit",async e=>{e.preventDefault();const form=e.currentTarget,button=form.querySelector('button[type="submit"]'),name=$("group-name").value.trim();if(!name){notify("Enter a group name.");return;}button.disabled=true;try{const {data,error}=await db.rpc("create_study_group",{p_name:name});if(error)throw error;form.reset();await loadGroups();await loadExtendedFeatures();notify("Group created. Invite code: "+(data?.join_code||"Open the group card to share it."));}catch(err){notify("Could not create group: "+(err.message||"Please try again."));}finally{button.disabled=false;}});
$("group-join-form").addEventListener("submit",async e=>{e.preventDefault();const form=e.currentTarget,button=form.querySelector('button[type="submit"]');button.disabled=true;try{const {error}=await db.rpc("join_study_group",{p_code:$("group-code").value.trim()});if(error)throw error;form.reset();await loadGroups();await loadExtendedFeatures();notify("You joined the group.");}catch(err){notify("Could not join group: "+(err.message||"Check the invite code."));}finally{button.disabled=false;}});
async function refreshProgress(){const [q,f,b]=await Promise.all([getRows("study_quiz_attempts"),getRows("study_focus_sessions","completed_at"),getRows("study_badges","earned_at")]);const done=tasks.filter(t=>t.completed).length,minutes=Math.floor(f.reduce((s,x)=>s+x.duration_seconds,0)/60);$("progress-tasks").textContent=done;$("progress-quizzes").textContent=q.length;$("progress-focus").textContent=minutes;const wanted=[];if(done>=1)wanted.push(["first-task","First Step"]);if(done>=5)wanted.push(["five-tasks","Task Champion"]);if(q.length>=1)wanted.push(["first-quiz","Quiz Starter"]);if(q.length>=5)wanted.push(["five-quizzes","Quiz Explorer"]);if(minutes>=25)wanted.push(["first-focus","Focus Finisher"]);if(f.length>=5)wanted.push(["five-focus","Focus Hero"]);for(const [key] of wanted)if(!b.some(x=>x.badge_key===key)){const r=await db.from("study_badges").insert({user_id:currentUser.id,badge_key:key});if(r.error&&r.error.code!=="23505")console.warn(r.error.message);}const {data:earned,error}=await db.from("study_badges").select("*").order("earned_at",{ascending:true});const names={"first-task":"First Step","five-tasks":"Task Champion","first-quiz":"Quiz Starter","five-quizzes":"Quiz Explorer","first-focus":"Focus Finisher","five-focus":"Focus Hero"},host=$("badge-list");host.replaceChildren();if(error||!earned?.length)host.append(el("p","empty-state","Complete tasks, quizzes and focus sessions to earn badges."));else earned.forEach(x=>host.append(el("span","earned-badge","★ "+(names[x.badge_key]||x.badge_key))));}
db.auth.onAuthStateChange((event,session)=>{currentUser=session?.user||null;if(currentUser){showApp();if(event==="SIGNED_IN"||event==="INITIAL_SESSION"){setTimeout(()=>refreshAll().catch(err=>notify("Could not load your study data: "+(err.message||"Please refresh."))),0);}}else{showAuth();if(timerInterval)clearInterval(timerInterval);}});

/* StudyHub extended learning suite */
let voiceRecognition=null,mockState=null,mockTimerInterval=null;
function safeText(s){return String(s??"");}
async function loadExtendedFeatures(){
 const [maps,voices,exams,questions,forum,assignments,scores,challengeRows]=await Promise.all([
  getRows("study_mind_maps"),getRows("study_voice_notes"),getRows("study_exam_attempts"),
  db.from("study_question_bank").select("*").order("created_at",{ascending:false}).limit(80),
  db.from("study_forum_posts").select("*").order("created_at",{ascending:false}).limit(30),
  db.from("study_assignments").select("*").order("created_at",{ascending:false}).limit(40),
  db.from("study_public_scores").select("display_name,points,opt_in").eq("opt_in",true).order("points",{ascending:false}).limit(20),
  groups.length?db.from("study_group_challenges").select("*").in("group_id",groups.map(g=>g.id)).order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})
 ]);
 renderSimpleRows("mindmap-list",maps,(x)=>x.title+" — "+x.content);
 renderSimpleRows("voice-list",voices,(x)=>x.title+" — "+x.transcript);
 renderPastQuestions(questions.data||[]);
 renderForum(forum.data||[]);
 renderAssignments(assignments.data||[]);
 renderLeaderboard(scores.data||[]);
 renderChallenges(challengeRows.data||[]);
 renderExamDates();
 renderReviewQueue();
 renderStudyReport();
 renderMockHistory(exams);
 const select=$("challenge-group");select.replaceChildren();if(!groups.length)select.append(new Option("Create or join a study group first",""));groups.forEach(g=>select.append(new Option(g.name,g.id)));
 const me=await db.from("study_public_scores").select("*").eq("user_id",currentUser.id).maybeSingle();
 if(me.data){$("leaderboard-name").value=me.data.display_name;$("leaderboard-optin").checked=me.data.opt_in;}
}
function renderSimpleRows(id,rows,format){const host=$(id);host.replaceChildren();if(!rows.length){host.append(el("p","empty-state","Nothing saved yet."));return;}rows.forEach(x=>host.append(el("div","item",format(x))));}
function renderPastQuestions(rows){const host=$("past-question-list");host.replaceChildren();if(!rows.length)host.append(el("p","empty-state","Add questions from your revision material. Verify the year/source before labelling a question as previous-year."));rows.forEach(q=>{const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-title",q.subject+" • "+q.chapter),el("div","item-meta",(q.exam_year||"Practice")+" • "+q.question),el("div","item-meta",q.answer||"No answer notes"));row.append(main);if(q.user_id===currentUser.id){const del=el("button","icon-button","Delete");del.addEventListener("click",()=>deleteRow("study_question_bank",q.id,loadExtendedFeatures));row.append(del);}host.append(row);});}
function renderForum(rows){const host=$("forum-list");host.replaceChildren();if(!rows.length)host.append(el("p","empty-state","No questions posted yet."));rows.forEach(p=>{const box=el("div","item"),main=el("div","item-main"),report=el("button","icon-button","Report");main.append(el("div","item-title",p.title),el("div","item-meta",p.subject+" • "+new Date(p.created_at).toLocaleString()),el("p","item-meta",p.body));report.addEventListener("click",()=>c3Report("forum_post",p.id));box.append(main,report);if(p.user_id===currentUser.id){const del=el("button","icon-button","Delete");del.addEventListener("click",()=>deleteRow("study_forum_posts",p.id,loadExtendedFeatures));box.append(del);}host.append(box);});}
function renderAssignments(rows){const host=$("assignment-list");host.replaceChildren();if(!rows.length)host.append(el("p","empty-state","No assignments published yet."));rows.forEach(a=>{const box=el("div","item"),main=el("div","item-main"),form=el("form","entry-form"),answer=el("textarea"),send=el("button","button button-quiet","Submit response");main.append(el("div","item-title",a.title),el("div","item-meta",a.subject+" • Due "+(a.due_date||"Not set")),el("p","item-meta",a.description));answer.placeholder="Your answer or completion note";answer.maxLength=4000;send.type="submit";form.append(answer,send);form.addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_assignment_submissions").upsert({assignment_id:a.id,user_id:currentUser.id,response:answer.value.trim(),submitted_at:new Date().toISOString()},{onConflict:"assignment_id,user_id"});if(error)notify(error.message);else notify("Assignment response saved.");});box.append(main,form);if(a.created_by===currentUser.id){const del=el("button","icon-button","Delete");del.addEventListener("click",()=>deleteRow("study_assignments",a.id,loadExtendedFeatures));box.append(del);}host.append(box);});}
function renderLeaderboard(rows){const host=$("leaderboard-list");host.replaceChildren();if(!rows.length)host.append(el("p","empty-state","No students have opted into the leaderboard yet."));rows.forEach((r,i)=>host.append(el("div","item",(i+1)+". "+r.display_name+" — "+r.points+" points")));}
function renderChallenges(rows){const host=$("challenge-list");host.replaceChildren();if(!rows.length)host.append(el("p","empty-state","No group challenges yet."));rows.forEach(c=>host.append(el("div","item",c.title+" • Goal: "+c.goal+" • "+(c.target_date||"No deadline"))));}
function renderMockHistory(result){const host=$("mock-history");host.replaceChildren();const rows=Array.isArray(result)?result:(result?.data||[]);if(!rows.length)host.append(el("p","empty-state","Your mock exam history will appear here."));rows.forEach(x=>host.append(el("div","item",x.title+" • "+x.score+"/"+x.total+" • "+new Date(x.created_at).toLocaleDateString())));}
$("ai-studio-form").addEventListener("submit",e=>{e.preventDefault();const mode=$("ai-mode").value,input=$("ai-input").value.trim(),prompts={doubt:"Act as a patient Class 9 Kerala-syllabus tutor. Explain this doubt step by step, define key terms, and finish with one practice question: ",notes:"Create clear Class 9 study notes with headings, definitions, examples, and a short recap from this topic: ",summary:"Summarise this chapter text into key ideas, important terms, and a short revision checklist. Do not add facts absent from the text: ",paper:"Create a balanced practice question paper with multiple-choice, short-answer, and long-answer questions from this topic. Include a separate answer key: ",assistant:"Act as a supportive Class 9 study assistant. Explain concepts clearly, ask one follow-up question when needed, and encourage understanding rather than copying: "};const out=el("div","item"),main=el("div","item-main");main.append(el("div","item-title","Ready-to-use study prompt"),el("p","item-meta",prompts[mode]+input));const copy=el("button","button button-primary","Copy prompt");copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(prompts[mode]+input);notify("Prompt copied.");}catch(_){notify("Select and copy the prompt text.");}});out.append(main,copy);$("ai-output").replaceChildren(out);});
$("mock-form").addEventListener("submit",e=>{e.preventDefault();if(mockState){notify("Finish or reload the current mock exam first.");return;}const topic=$("mock-subject").value,bank=quizBank[topic].slice().sort(()=>Math.random()-.5);mockState={title:$("mock-title").value.trim(),topic,questions:bank,index:0,score:0,started:Date.now(),limit:15*60};showMockQuestion();clearInterval(mockTimerInterval);mockTimerInterval=setInterval(()=>{if(!mockState){clearInterval(mockTimerInterval);return;}const left=Math.max(0,mockState.limit-Math.floor((Date.now()-mockState.started)/1000));const label=$("mock-time-left");if(label)label.textContent="Time left: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0");if(left===0)finishMock();},1000);});
function showMockQuestion(){const host=$("mock-area");host.replaceChildren();if(!mockState)return;const elapsed=Math.floor((Date.now()-mockState.started)/1000),remaining=Math.max(0,mockState.limit-elapsed);host.append(el("p","item-meta","Time left: "+Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0")));host.lastChild.id="mock-time-left";if(remaining===0||mockState.index>=mockState.questions.length){finishMock();return;}const q=mockState.questions[mockState.index],form=el("form","entry-form"),wrap=el("div","quiz-question");wrap.append(el("p","", "Question "+(mockState.index+1)+" of "+mockState.questions.length+": "+q[0]));q[1].forEach((v,i)=>{const l=el("label","quiz-option"),r=el("input");r.type="radio";r.name="mock-choice";r.value=i;r.required=true;l.append(r,document.createTextNode(v));form.append(l);});const b=el("button","button button-primary","Submit answer");b.type="submit";form.append(b);form.addEventListener("submit",e=>{e.preventDefault();if(Number(new FormData(form).get("mock-choice"))===q[2])mockState.score++;mockState.index++;showMockQuestion();});wrap.append(form);host.append(wrap);}
async function finishMock(){if(!mockState)return;clearInterval(mockTimerInterval);const m=mockState;mockState=null;$("mock-area").replaceChildren(el("p","item-title","Mock exam finished: "+m.score+"/"+m.questions.length));const {error}=await db.from("study_exam_attempts").insert({user_id:currentUser.id,title:m.title,subject:m.topic,score:m.score,total:m.questions.length});if(error)notify(error.message);else{notify("Mock exam result saved.");await loadExtendedFeatures();await refreshProgress();}}
$("past-question-form").addEventListener("submit",async e=>{e.preventDefault();const y=Number($("pq-year").value)||null;const {error}=await db.from("study_question_bank").insert({user_id:currentUser.id,class_level:"Class 9",subject:$("pq-subject").value.trim(),chapter:$("pq-chapter").value.trim(),exam_year:y,question:$("pq-question").value.trim(),answer:$("pq-answer").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtendedFeatures();notify("Question saved.");});
$("paper-form").addEventListener("submit",async e=>{e.preventDefault();const {data,error}=await db.from("study_question_bank").select("subject,chapter,question,answer,exam_year").limit(25);if(error){notify(error.message);return;}const host=$("paper-output");host.replaceChildren(el("div","item-title",$("paper-title").value.trim()));(data||[]).forEach((q,i)=>host.append(el("div","item",(i+1)+". ["+q.subject+"] "+q.question)));if(!data?.length)host.append(el("p","empty-state","Add questions first to generate a paper."));});
$("mindmap-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_mind_maps").insert({user_id:currentUser.id,title:$("mindmap-title").value.trim(),content:$("mindmap-content").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtendedFeatures();notify("Mind map saved.");});
$("reader-search").addEventListener("click",()=>{const q=$("reader-subject").value.trim();if(!q){notify("Enter a subject first.");return;}const host=$("reader-result"),a=el("a","resource-link","Search official Kerala study resources for "+q+" ↗");a.href="https://www.google.com/search?q="+encodeURIComponent(q+" Kerala SCERT Samagra textbook");a.target="_blank";a.rel="noopener noreferrer";host.replaceChildren(a);});
function startVoice(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){notify("Speech recognition is not supported in this browser. You can type a note instead.");return;}voiceRecognition=new SR();voiceRecognition.lang="en-IN";voiceRecognition.continuous=true;voiceRecognition.interimResults=true;voiceRecognition.onresult=e=>{let text="";for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)text+=e.results[i][0].transcript+" ";if(text)$("voice-transcript").value+=text;};voiceRecognition.onerror=()=>notify("Voice recognition stopped. Check microphone permission.");voiceRecognition.start();notify("Listening…");}
$("voice-start").addEventListener("click",startVoice);$("voice-stop").addEventListener("click",()=>{voiceRecognition?.stop();notify("Voice capture stopped.");});
$("voice-save").addEventListener("click",async()=>{const title=$("voice-title").value.trim(),transcript=$("voice-transcript").value.trim();if(!title||!transcript){notify("Add a title and transcript.");return;}const {error}=await db.from("study_voice_notes").insert({user_id:currentUser.id,title,transcript});if(error){notify(error.message);return;}$("voice-title").value="";$("voice-transcript").value="";await loadExtendedFeatures();notify("Voice note saved.");});
function renderReviewQueue(){const host=$("review-queue"),due=flashcards.filter(c=>!c.next_review_at||new Date(c.next_review_at)<=new Date());host.replaceChildren();if(!due.length){host.append(el("p","empty-state","No flashcards due. Add cards or come back at the next review time."));return;}due.forEach(c=>{const box=el("div","item"),main=el("div","item-main"),answer=el("p","item-meta","Answer hidden — reveal when ready"),reveal=el("button","icon-button","Reveal"),easy=el("button","button button-primary","Remembered"),hard=el("button","button button-quiet","Practise again");main.append(el("div","item-title",c.front),answer);reveal.addEventListener("click",()=>answer.textContent=c.back);easy.addEventListener("click",()=>scheduleCard(c, true));hard.addEventListener("click",()=>scheduleCard(c,false));box.append(main,reveal,easy,hard);host.append(box);});}
async function scheduleCard(c,easy){const days=easy?Math.min(30,Math.max(2,(c.review_interval_days||1)*2)):1;const {error}=await db.from("study_flashcards").update({last_reviewed_at:new Date().toISOString(),review_interval_days:days,next_review_at:new Date(Date.now()+days*86400000).toISOString()}).eq("id",c.id);if(error){notify(error.message);return;}flashcards=await getRows("study_flashcards");renderReviewQueue();renderFlashcards();notify("Next review scheduled in "+days+" day(s).");}
function renderExamDates(){const host=$("exam-date-list");host.replaceChildren();let items=[];try{items=JSON.parse(localStorage.getItem("studyhub_exam_dates")||"[]");}catch(_){}items.forEach((x,i)=>{const days=Math.ceil((new Date(x.date+"T00:00:00")-new Date(new Date().toDateString()))/86400000),row=el("div","item",x.title+" • "+(days<0?"Date passed":days===0?"Today":days+" days left"));const del=el("button","icon-button","Delete");del.addEventListener("click",()=>{items.splice(i,1);localStorage.setItem("studyhub_exam_dates",JSON.stringify(items));renderExamDates();});row.append(del);host.append(row);});if(!items.length)host.append(el("p","empty-state","No exam dates saved."));}
$("exam-date-form").addEventListener("submit",e=>{e.preventDefault();const items=JSON.parse(localStorage.getItem("studyhub_exam_dates")||"[]");items.push({title:$("exam-date-title").value.trim(),date:$("exam-date-value").value});localStorage.setItem("studyhub_exam_dates",JSON.stringify(items));e.target.reset();renderExamDates();notify("Exam countdown saved on this device.");});
function renderStudyReport(){const now=new Date(),weekAgo=new Date(now.getFullYear(),now.getMonth(),now.getDate()-6);const focus=window._focusRows||[],weekFocus=focus.filter(x=>new Date(x.completed_at)>=weekAgo).reduce((s,x)=>s+x.duration_seconds,0);const weekDone=tasks.filter(t=>t.completed&&new Date(t.created_at)>=weekAgo).length;$("week-minutes").textContent=Math.floor(weekFocus/60);$("week-tasks").textContent=weekDone;const days=new Set([...focus.map(x=>new Date(x.completed_at).toDateString()),...tasks.filter(t=>t.completed).map(x=>new Date(x.created_at).toDateString())]);let streak=0,d=new Date();while(days.has(d.toDateString())){streak++;d.setDate(d.getDate()-1);} $("streak-days").textContent=streak;$("weekly-report").replaceChildren(el("p","item-meta","Last 7 days: "+weekDone+" completed tasks and "+Math.floor(weekFocus/60)+" focused minutes."));}
$("leaderboard-form").addEventListener("submit",async e=>{e.preventDefault();const points=tasks.filter(t=>t.completed).length*10;const {error}=await db.from("study_public_scores").upsert({user_id:currentUser.id,display_name:$("leaderboard-name").value.trim()||"Student",points,opt_in:$("leaderboard-optin").checked,updated_at:new Date().toISOString()},{onConflict:"user_id"});if(error){notify(error.message);return;}await loadExtendedFeatures();notify("Leaderboard preference saved.");});
$("challenge-form").addEventListener("submit",async e=>{e.preventDefault();const group_id=$("challenge-group").value;if(!group_id){notify("Create or join a group first.");return;}const {error}=await db.from("study_group_challenges").insert({group_id,created_by:currentUser.id,title:$("challenge-title").value.trim(),goal:Number($("challenge-goal").value)||1,target_date:$("challenge-date").value||null});if(error){notify(error.message);return;}e.target.reset();await loadExtendedFeatures();notify("Group challenge created.");});
$("forum-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_forum_posts").insert({user_id:currentUser.id,subject:$("forum-subject").value.trim(),title:$("forum-title").value.trim(),body:$("forum-body").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtendedFeatures();notify("Question posted.");});
$("assignment-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_assignments").insert({created_by:currentUser.id,title:$("assignment-title").value.trim(),subject:$("assignment-subject").value.trim(),description:$("assignment-description").value.trim(),due_date:$("assignment-due").value||null});if(error){notify(error.message);return;}e.target.reset();await loadExtendedFeatures();notify("Assignment published.");});
const originalRefreshAll=refreshAll;
refreshAll=async function(){await originalRefreshAll();try{window._focusRows=await getRows("study_focus_sessions","completed_at");await loadExtendedFeatures();}catch(err){notify("Some new study tools could not load: "+err.message);}};
const originalRenderFlashcards=renderFlashcards;
renderFlashcards=function(){originalRenderFlashcards();renderReviewQueue();};


/* Additional StudyHub features */
const extraTables=["study_bookmarks","study_vocabulary","study_goals","study_timetable","study_live_classes","study_teacher_feedback","study_resources","study_doubt_history"];
async function extraRows(table,order="created_at"){const {data,error}=await db.from(table).select("*").order(order,{ascending:false}).limit(100);if(error)throw error;return data||[];}
function safeLink(v){try{const u=new URL(v);return ["https:","http:"].includes(u.protocol)?u.href:null;}catch(_){return null;}}
function renderExtraList(id,rows,format,table){const host=$(id);host.replaceChildren();if(!rows.length){host.append(el("p","empty-state","Nothing here yet."));return;}rows.forEach(x=>{const row=el("div","item"),main=el("div","item-main");main.append(format(x));row.append(main);if(x.user_id===currentUser.id||x.teacher_id===currentUser.id){const del=el("button","icon-button","Delete");del.addEventListener("click",async()=>{if(!confirm("Delete this item?"))return;const {error}=await db.from(table).delete().eq("id",x.id);if(error)notify(error.message);else await loadExtraFeatures();});row.append(del);}host.append(row);});}
async function loadExtraFeatures(){
 const [bookmarks,vocab,goals,timetable,classes,feedback,resources,doubts]=await Promise.all([
 extraRows("study_bookmarks"),extraRows("study_vocabulary"),extraRows("study_goals","target_date"),extraRows("study_timetable","start_time"),extraRows("study_live_classes","starts_at"),extraRows("study_teacher_feedback"),extraRows("study_resources"),extraRows("study_doubt_history")
 ]);
 renderExtraList("bookmark-list",bookmarks,x=>{const a=el("a","resource-link",x.title+" ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";const p=el("p","item-meta",x.subject||"");const w=el("div");w.append(a,p);return w;},"study_bookmarks");
 renderExtraList("vocab-list",vocab,x=>el("div","item-title",x.word+" — "+x.meaning+(x.example?" | "+x.example:"")),"study_vocabulary");
 const gh=$("goal-list");gh.replaceChildren();goals.forEach(g=>{const row=el("div","item"),cb=el("input","check-button"),main=el("div","item-main");cb.type="checkbox";cb.checked=g.completed;cb.addEventListener("change",async()=>{const {error}=await db.from("study_goals").update({completed:cb.checked}).eq("id",g.id);if(error)notify(error.message);else await loadExtraFeatures();});main.append(el("div","item-title",g.title),el("div","item-meta",(g.target_date||"No target date")+(g.completed?" • Completed":"")));row.append(cb,main);gh.append(row);});if(!goals.length)gh.append(el("p","empty-state","No goals yet."));
 const days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];const th=$("timetable-list");th.replaceChildren();timetable.sort((a,b)=>a.day_of_week-b.day_of_week||a.start_time.localeCompare(b.start_time)).forEach(t=>th.append(el("div","item",days[t.day_of_week]+" • "+t.start_time.slice(0,5)+" • "+t.subject+(t.room?" • "+t.room:""))));if(!timetable.length)th.append(el("p","empty-state","Add your weekly class schedule."));
 renderExtraList("live-class-list",classes,x=>{const wrap=el("div"),a=el("a","resource-link",x.title+" ↗");a.href=x.class_url;a.target="_blank";a.rel="noopener noreferrer";wrap.append(a,el("p","item-meta",(x.subject||"")+" • "+(x.starts_at?new Date(x.starts_at).toLocaleString():"Time not set")));return wrap;},"study_live_classes");
 renderExtraList("feedback-list",feedback,x=>el("div","item-meta",(x.subject||"General")+" • "+x.feedback),"study_teacher_feedback");
 renderExtraList("resource-list",resources,x=>{const wrap=el("div"),a=el("a","resource-link",x.title+" ↗");a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";wrap.append(a,el("p","item-meta",(x.subject||"")+" • "+(x.description||"Shared resource")));return wrap;},"study_resources");
 renderExtraList("doubt-history-list",doubts,x=>el("div","item-meta",x.question),"study_doubt_history");
 const rc=$("revision-calendar");rc.replaceChildren();goals.filter(g=>!g.completed&&g.target_date).sort((a,b)=>a.target_date.localeCompare(b.target_date)).forEach(g=>rc.append(el("div","item",g.target_date+" • "+g.title)));if(!rc.children.length)rc.append(el("p","empty-state","Add goals with target dates to build your revision calendar."));
}
$("tutor-form").addEventListener("submit",e=>{e.preventDefault();const topic=$("tutor-topic").value.trim(),level=$("tutor-level").value,prompt="You are a supportive Kerala Class 9 tutor. Explain "+topic+" at "+level+" level. Use simple steps, examples, check understanding with one question, and do not invent facts.";const box=el("div","item"),p=el("p","item-meta",prompt),b=el("button","button button-primary","Copy tutor prompt");b.addEventListener("click",()=>navigator.clipboard?.writeText(prompt).then(()=>notify("Prompt copied.")).catch(()=>notify("Copy is unavailable in this browser.")));box.append(p,b);$("tutor-output").replaceChildren(box);});
$("live-class-form").addEventListener("submit",async e=>{e.preventDefault();const url=safeLink($("live-url").value);if(!url){notify("Enter a valid http or https link.");return;}const {error}=await db.from("study_live_classes").insert({user_id:currentUser.id,title:$("live-title").value.trim(),subject:$("live-subject").value.trim(),class_url:url,starts_at:$("live-start").value?new Date($("live-start").value).toISOString():null});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Class link saved.");});
$("doubt-history-form").addEventListener("submit",async e=>{e.preventDefault();const q=$("doubt-question").value.trim(),{error}=await db.from("study_doubt_history").insert({user_id:currentUser.id,question:q,prompt:"Revisit and explain this question step by step: "+q});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Doubt saved.");});
$("bookmark-form").addEventListener("submit",async e=>{e.preventDefault();const url=safeLink($("bookmark-url").value);if(!url){notify("Enter a valid http or https URL.");return;}const {error}=await db.from("study_bookmarks").insert({user_id:currentUser.id,title:$("bookmark-title").value.trim(),subject:$("bookmark-subject").value.trim(),url});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Bookmark saved.");});
$("pdf-files").addEventListener("change",e=>{const host=$("pdf-list");host.replaceChildren();Array.from(e.target.files||[]).forEach(file=>{const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-title",file.name),el("div","item-meta",Math.round(file.size/1024)+" KB • Available this session"));const open=el("button","icon-button","Open");open.addEventListener("click",()=>window.open(URL.createObjectURL(file),"_blank","noopener"));row.append(main,open);host.append(row);});if(!e.target.files?.length)host.append(el("p","empty-state","Choose PDFs to organise them here."));});
$("speak-start").addEventListener("click",()=>{if(!("speechSynthesis" in window)){notify("Text-to-speech is not supported here.");return;}const text=$("speak-text").value.trim();if(!text){notify("Enter some notes first.");return;}speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text));});
$("speak-stop").addEventListener("click",()=>window.speechSynthesis?.cancel());
const typingStart=Date.now();$("typing-check").addEventListener("click",()=>{const target=$("typing-passage").textContent.trim(),typed=$("typing-input").value.trim(),correct=[...typed].filter((c,i)=>c===target[i]).length,accuracy=typed.length?Math.round(correct/typed.length*100):0,minutes=Math.max((Date.now()-typingStart)/60000,1/60),wpm=Math.round(typed.split(/\s+/).filter(Boolean).length/minutes);$("typing-result").textContent="Accuracy: "+accuracy+"% • Approx. speed: "+wpm+" words/minute.";});
$("vocab-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_vocabulary").insert({user_id:currentUser.id,word:$("vocab-word").value.trim(),meaning:$("vocab-meaning").value.trim(),example:$("vocab-example").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Vocabulary word saved.");});
const grammarBank=[["She ___ to school every day.",["go","goes","going"],1],["Choose the correct plural of child.",["childs","children","childes"],1],["Which is an adjective?",["quickly","blue","run"],1]];
function startGrammar(){let i=0,score=0;const host=$("grammar-area");function next(){host.replaceChildren();if(i===grammarBank.length){host.append(el("div","item-title","Grammar score: "+score+"/"+grammarBank.length));return;}const q=grammarBank[i],form=el("form","entry-form");form.append(el("p","item-title",q[0]));q[1].forEach((v,n)=>{const l=el("label","quiz-option"),r=el("input");r.type="radio";r.name="grammar";r.value=n;r.required=true;l.append(r,document.createTextNode(v));form.append(l);});const b=el("button","button button-primary","Next");b.type="submit";form.append(b);form.addEventListener("submit",e=>{e.preventDefault();if(Number(new FormData(form).get("grammar"))===q[2])score++;i++;next();});host.append(form);}next();}
$("grammar-start").addEventListener("click",startGrammar);
const labBanks={math:[["15 × 6 = ?",["80","90","100"],1],["Area of a 4 cm square?",["8 cm²","16 cm²","20 cm²"],1],["3/4 as a decimal?",["0.25","0.75","1.5"],1]],science:[["Which organ pumps blood?",["Lungs","Heart","Kidney"],1],["Plants make food by…",["Photosynthesis","Respiration","Evaporation"],0],["SI unit of force?",["Joule","Newton","Watt"],1]]};
function runLab(kind){let i=0,score=0;const host=$("lab-area");function next(){host.replaceChildren();if(i===labBanks[kind].length){host.append(el("div","item-title","Practice result: "+score+"/"+i));return;}const q=labBanks[kind][i],form=el("form","entry-form");form.append(el("p","item-title",q[0]));q[1].forEach((v,n)=>{const l=el("label","quiz-option"),r=el("input");r.type="radio";r.name="lab";r.value=n;r.required=true;l.append(r,document.createTextNode(v));form.append(l);});const b=el("button","button button-primary","Next");b.type="submit";form.append(b);form.addEventListener("submit",e=>{e.preventDefault();if(Number(new FormData(form).get("lab"))===q[2])score++;i++;next();});host.append(form);}next();}
$("math-lab").addEventListener("click",()=>runLab("math"));$("science-lab").addEventListener("click",()=>runLab("science"));
$("exam-hall-toggle").addEventListener("click",()=>{const on=document.body.classList.toggle("exam-hall");$("mock-area").closest(".extended-panel").classList.toggle("exam-hall-keep",on);$("exam-hall-toggle").textContent=on?"Exit exam hall mode":"Enter exam hall mode";$("exam-hall-status").textContent=on?"Exam hall mode is active. Other feature panels are hidden.":"Normal study view.";});
$("parent-report").addEventListener("click",()=>{const completed=tasks.filter(t=>t.completed).length,minutes=Number($("progress-focus").textContent)||0,quizzes=Number($("progress-quizzes").textContent)||0,report="StudyHub progress summary\nTasks completed: "+completed+"\nQuiz attempts: "+quizzes+"\nFocus minutes: "+minutes+"\nThis is a student-generated summary.";const host=$("parent-report-output");host.replaceChildren(el("p","item-meta",report));const b=el("button","button button-quiet","Copy summary");b.addEventListener("click",()=>navigator.clipboard?.writeText(report).then(()=>notify("Summary copied.")).catch(()=>notify("Copy unavailable.")));host.append(b);});
$("feedback-form").addEventListener("submit",async e=>{e.preventDefault();const note=$("feedback-text").value.trim();const {error}=await db.from("study_teacher_feedback").insert({teacher_id:currentUser.id,student_id:currentUser.id,subject:$("feedback-subject").value.trim(),feedback:note});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Feedback note saved.");});
$("timetable-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_timetable").insert({user_id:currentUser.id,day_of_week:Number($("timetable-day").value),start_time:$("timetable-time").value,subject:$("timetable-subject").value.trim(),room:$("timetable-room").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Timetable slot saved.");});
$("resource-form").addEventListener("submit",async e=>{e.preventDefault();const url=safeLink($("resource-url").value);if(!url){notify("Enter a valid http or https URL.");return;}const {error}=await db.from("study_resources").insert({user_id:currentUser.id,title:$("resource-title").value.trim(),subject:$("resource-subject").value.trim(),url,description:$("resource-description").value.trim()});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Resource shared with signed-in users.");});
$("goal-form").addEventListener("submit",async e=>{e.preventDefault();const {error}=await db.from("study_goals").insert({user_id:currentUser.id,title:$("goal-title").value.trim(),target_date:$("goal-date").value||null});if(error){notify(error.message);return;}e.target.reset();await loadExtraFeatures();notify("Study goal saved.");});
$("offline-check").addEventListener("click",async()=>{const status=$("offline-status");if(!("serviceWorker" in navigator)){status.textContent="Offline caching is not supported in this browser.";return;}try{const reg=await navigator.serviceWorker.register("./sw.js");status.textContent="Offline app shell cached when this page is online. Your Supabase data still needs internet to sync.";notify("Offline support is ready.");}catch(err){status.textContent="Could not enable offline cache: "+err.message;}});
$("doubt-history-list").addEventListener("click",e=>{const target=e.target.closest("[data-copy-prompt]");if(target)navigator.clipboard?.writeText(target.dataset.copyPrompt);});
function renderDailyChallenge(){
 const bank=[
  ["What is the SI unit of force?",["Newton","Joule","Watt"],0],
  ["What is 9 × 7?",["56","63","72"],1],
  ["Which gas do plants absorb?",["Oxygen","Carbon dioxide","Nitrogen"],1],
  ["How many degrees are in a right angle?",["45","90","180"],1]
 ];
 const day=Math.floor(Date.now()/86400000),q=bank[day%bank.length],host=$("daily-challenge");
 if(!host)return;
 const form=el("form","entry-form");
 const result=el("p","item-meta","");
 result.setAttribute("role","status");
 result.setAttribute("aria-live","polite");
 host.replaceChildren(el("p","item-meta","Daily challenge • "+new Date().toLocaleDateString()));
 form.append(el("p","item-title",q[0]));
 q[1].forEach((v,n)=>{
  const label=el("label","quiz-option"),radio=el("input");
  radio.type="radio";radio.name="daily";radio.value=String(n);
  label.append(radio,document.createTextNode(v));form.append(label);
 });
 const button=el("button","button button-primary","Check answer");
 button.type="button";
 button.addEventListener("click",()=>{
  const selected=form.querySelector('input[name="daily"]:checked');
  if(!selected){result.textContent="Please select an answer first.";result.className="item-meta error";return;}
  const correct=Number(selected.value)===q[2];
  result.className="item-meta "+(correct?"success":"error");
  result.textContent=correct
   ?"Correct! Great work."
   :"Not quite. Correct answer: "+q[1][q[2]]+". Review it and try the next daily challenge.";
  form.querySelectorAll('input[name="daily"]').forEach(input=>input.disabled=true);
  button.disabled=true;
  button.textContent="Answer checked";
 });
 form.addEventListener("submit",event=>{event.preventDefault();button.click();});
 form.append(button,result);
 host.append(form);
}
const originalRefreshAllMore=refreshAll;
refreshAll=async function(){
 renderDailyChallenge();
 await originalRefreshAllMore();
 loadExtraFeatures().catch(err=>notify("Some extra tools could not load: "+err.message));
};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});


/* StudyHub next feature pack */
const nextTables=["study_attendance","study_exam_schedule","study_chapter_progress","study_reading_log","study_journal","study_habits","study_projects","study_lab_logs"];
async function nextLoad(){const [att,exams,chapters,reads,journals,habits,projects,labs]=await Promise.all([getRows("study_attendance"),getRows("study_exam_schedule"),getRows("study_chapter_progress","updated_at"),getRows("study_reading_log"),getRows("study_journal"),getRows("study_habits"),getRows("study_projects"),getRows("study_lab_logs")]);nextRender("n-att-list",att,x=>x.attendance_date+" • "+x.status+(x.note?" • "+x.note:""),"study_attendance");nextRender("n-exam-list",exams,x=>x.exam_date+" • "+x.subject+(x.start_time?" • "+x.start_time.slice(0,5):"")+(x.venue?" • "+x.venue:""),"study_exam_schedule");nextRender("n-ch-list",chapters,x=>x.subject+" • "+x.chapter+" — "+x.status,"study_chapter_progress");nextRender("n-read-list",reads,x=>x.title+(x.author?" • "+x.author:"")+" • "+x.pages+" pages"+(x.notes?" • "+x.notes:""),"study_reading_log");nextRender("n-journal-list",journals,x=>x.entry_date+" • "+x.title+" — "+x.content,"study_journal");nextRender("n-habit-list",habits,x=>x.done_date+" • "+x.habit,"study_habits");nextRender("n-project-list",projects,x=>x.title+" • "+x.status+(x.due_date?" • Due "+x.due_date:"")+(x.details?" — "+x.details:""),"study_projects");nextRender("n-lab-list",labs,x=>x.title+" • "+x.subject+" — "+x.observation+(x.conclusion?" • Conclusion: "+x.conclusion:""),"study_lab_logs");}
function nextRender(id,rows,format,table){const host=$(id);host.replaceChildren();if(!rows.length){host.append(el("p","empty-state","Nothing saved yet."));return;}rows.forEach(x=>{const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-meta",format(x)));row.append(main);const del=el("button","icon-button","Delete");del.addEventListener("click",async()=>{if(!confirm("Delete this record?"))return;const {error}=await db.from(table).delete().eq("id",x.id);if(error)notify(error.message);else nextLoad().catch(e=>notify(e.message));});row.append(del);host.append(row);});}
function nextBind(form,table,fields,conflict,after=()=>{}){$(form).addEventListener("submit",async e=>{e.preventDefault();const values=fields();const {error}=await db.from(table).upsert(values,conflict?{onConflict:conflict}:{});if(error){notify(error.message);return;}e.target.reset();if(after)after();await nextLoad();notify("Saved.");});}
nextBind("n-att-form","study_attendance",()=>({user_id:currentUser.id,attendance_date:$("n-att-date").value,status:$("n-att-status").value,note:$("n-att-note").value.trim()}),"user_id,attendance_date");
nextBind("n-exam-form","study_exam_schedule",()=>({user_id:currentUser.id,subject:$("n-exam-subject").value.trim(),exam_date:$("n-exam-date").value,start_time:$("n-exam-time").value||null,venue:$("n-exam-venue").value.trim(),notes:$("n-exam-notes").value.trim()}));
nextBind("n-ch-form","study_chapter_progress",()=>({user_id:currentUser.id,subject:$("n-ch-subject").value.trim(),chapter:$("n-ch-name").value.trim(),status:$("n-ch-status").value,updated_at:new Date().toISOString()}),"user_id,subject,chapter");
nextBind("n-read-form","study_reading_log",()=>({user_id:currentUser.id,title:$("n-read-title").value.trim(),author:$("n-read-author").value.trim(),pages:Number($("n-read-pages").value)||0,read_on:$("n-read-date").value||new Date().toISOString().slice(0,10),notes:$("n-read-notes").value.trim()}));
nextBind("n-journal-form","study_journal",()=>({user_id:currentUser.id,title:$("n-journal-title").value.trim(),content:$("n-journal-content").value.trim()}));
nextBind("n-habit-form","study_habits",()=>({user_id:currentUser.id,habit:$("n-habit-name").value.trim(),done_date:$("n-habit-date").value||new Date().toISOString().slice(0,10)}),"user_id,habit,done_date");
nextBind("n-project-form","study_projects",()=>({user_id:currentUser.id,title:$("n-project-title").value.trim(),subject:$("n-project-subject").value.trim(),due_date:$("n-project-due").value||null,status:$("n-project-status").value,details:$("n-project-details").value.trim()}));
nextBind("n-lab-form","study_lab_logs",()=>({user_id:currentUser.id,title:$("n-lab-title").value.trim(),subject:$("n-lab-subject").value.trim(),observation:$("n-lab-observation").value.trim(),conclusion:$("n-lab-conclusion").value.trim()}));
function safeArithmetic(input){const tokens=input.match(/\d+(?:\.\d+)?|[()+*/%-]/g)||[];if(tokens.join("")!==input.replace(/\s+/g,""))throw Error("Invalid");let pos=0;function atom(){const t=tokens[pos++];if(t==="("){const v=expr();if(tokens[pos++]!==")")throw Error("Bracket");return v;}if(t==="-" )return -atom();if(t==="+" )return atom();if(!t||!/^\d/.test(t))throw Error("Number");return Number(t);}function term(){let v=atom();while(["*","/","%"].includes(tokens[pos])){const op=tokens[pos++],b=atom();v=op==="*"?v*b:op==="/"?v/b:v%b;}return v;}function expr(){let v=term();while(["+","-"].includes(tokens[pos])){const op=tokens[pos++],b=term();v=op==="+"?v+b:v-b;}return v;}const result=expr();if(pos!==tokens.length||!Number.isFinite(result))throw Error("Invalid");return result;}
$("n-calc-run").addEventListener("click",()=>{const s=$("n-calc-expression").value.trim();if(!/^[0-9+*/().%\s-]+$/.test(s)||!s||s.length>80){$("n-calc-result").textContent="Enter a valid arithmetic expression.";return;}try{const v=safeArithmetic(s);$("n-calc-result").textContent=Number.isFinite(v)?"Result: "+v:"Invalid calculation";}catch(_){$("n-calc-result").textContent="Could not calculate."; }});
const conversions={"km-mi":.621371,"mi-km":1.609344,"m-cm":100,"cm-m":.01,"kg-g":1000,"g-kg":.001,"l-ml":1000,"ml-l":.001};
$("n-convert-run").addEventListener("click",()=>{const v=Number($("n-convert-value").value),k=$("n-convert-kind").value;if(!Number.isFinite(v)){$("n-convert-result").textContent="Enter a number.";return;}let out;if(k==="c-f")out=v*9/5+32;else if(k==="f-c")out=(v-32)*5/9;else out=v*conversions[k];$("n-convert-result").textContent="Result: "+Number(out.toFixed(5));});
const elements=[["H","Hydrogen",1],["He","Helium",2],["Li","Lithium",3],["Be","Beryllium",4],["B","Boron",5],["C","Carbon",6],["N","Nitrogen",7],["O","Oxygen",8],["F","Fluorine",9],["Ne","Neon",10],["Na","Sodium",11],["Mg","Magnesium",12],["Al","Aluminium",13],["Si","Silicon",14],["P","Phosphorus",15],["S","Sulfur",16],["Cl","Chlorine",17],["Ar","Argon",18],["K","Potassium",19],["Ca","Calcium",20],["Fe","Iron",26],["Cu","Copper",29],["Zn","Zinc",30],["Ag","Silver",47],["Au","Gold",79],["Hg","Mercury",80],["Pb","Lead",82],["U","Uranium",92]];
function findElements(){const q=$("n-element-search").value.trim().toLowerCase(),host=$("n-element-result");host.replaceChildren();elements.filter(x=>!q||x.join(" ").toLowerCase().includes(q)).forEach(x=>host.append(el("div","item",x[0]+" • "+x[1]+" • Atomic number "+x[2])));if(!host.children.length)host.append(el("p","empty-state","No matching element in this quick reference."));}
$("n-element-search").addEventListener("input",findElements);findElements();
$("n-geo-run").addEventListener("click",()=>{const a=Number($("n-geo-a").value),b=Number($("n-geo-b").value),s=$("n-geo-shape").value;if(!(a>0)||(["rectangle","triangle"].includes(s)&&!(b>0))){$("n-geo-result").textContent="Enter positive dimensions.";return;}const area=s==="rectangle"?a*b:s==="square"?a*a:s==="triangle"?a*b/2:Math.PI*a*a;$("n-geo-result").textContent="Area: "+Number(area.toFixed(4))+" square units";});
$("n-cite-run").addEventListener("click",()=>{const author=$("n-cite-author").value.trim()||"Author unknown",title=$("n-cite-title").value.trim(),site=$("n-cite-site").value.trim(),date=$("n-cite-date").value,url=$("n-cite-url").value.trim();if(!title){notify("Enter a title.");return;}const line=author+". (“"+title+"”). "+site+(date?" ("+date+")":"")+(url?". "+url:".");const host=$("n-cite-result");host.replaceChildren(el("p","item-meta",line));const b=el("button","button button-quiet","Copy citation");b.addEventListener("click",()=>navigator.clipboard?.writeText(line).then(()=>notify("Citation copied.")));host.append(b);});
$("n-essay-run").addEventListener("click",()=>{const t=$("n-essay-topic").value.trim();if(!t){notify("Enter a topic.");return;}const lines=["Title: "+t,"Introduction: introduce the topic and explain why it matters.","Main point 1: define the key idea and give an example.","Main point 2: explain evidence, facts or a different viewpoint.","Main point 3: discuss an impact or practical example.","Conclusion: summarise the argument in your own words."];const host=$("n-essay-result");host.replaceChildren(el("p","item-meta",lines.join("\n\n")));});
$("n-pres-run").addEventListener("click",()=>{const t=$("n-pres-topic").value.trim(),m=Math.max(1,Math.min(60,Number($("n-pres-mins").value)||5));if(!t){notify("Enter a topic.");return;}const parts=["Opening and objective — "+Math.max(1,Math.round(m*.1))+" min","Background and key terms — "+Math.round(m*.2)+" min","Main explanation with examples — "+Math.round(m*.45)+" min","Summary and conclusion — "+Math.round(m*.15)+" min","Questions — "+Math.max(1,m-Math.round(m*.9))+" min"];$("n-pres-result").replaceChildren(el("p","item-meta",t+"\n"+parts.join("\n")));});
const debateTopics=["Should school homework be limited?","Is teamwork more effective than individual study?","Should every student learn basic coding?","Are printed textbooks still important?","Should schools have more practical science activities?","Does regular reading improve communication?"];
$("n-debate-run").addEventListener("click",()=>{$("n-debate-result").replaceChildren(el("div","item-title",debateTopics[Math.floor(Math.random()*debateTopics.length)]));});
$("n-worksheet-run").addEventListener("click",()=>{const topic=$("n-worksheet-topic").value.trim()||"today's lesson",type=$("n-worksheet-type").value;const prompts=type==="math"?["Write the rule or formula for "+topic+".","Solve one easy example and show steps.","Create a real-life word problem about "+topic+".","Find and correct a common mistake.","Write one challenge question and solve it."]:type==="science"?["Define "+topic+" in your own words.","Draw and label a related diagram.","Explain one real-world example.","Write two facts and one question.","Describe a simple safe classroom demonstration, if appropriate."]:["Write five key words related to "+topic+".","Create three sentences using the key words.","Write a short paragraph explaining "+topic+".","Find one grammar point to practise.","Summarise the topic in three sentences."];$("n-worksheet-result").replaceChildren(el("p","item-meta",prompts.map((x,i)=>(i+1)+". "+x).join("\n")));});
$("n-grade-run").addEventListener("click",()=>{const a=Number($("n-grade-obtained").value),b=Number($("n-grade-total").value);$("n-grade-result").textContent=b>0&&a>=0&&a<=b?"Percentage: "+(a/b*100).toFixed(2)+"%":"Enter valid marks (obtained cannot exceed total).";});
$("n-picker-run").addEventListener("click",()=>{const items=$("n-picker-list").value.split("\n").map(x=>x.trim()).filter(Boolean);$("n-picker-result").textContent=items.length?items[Math.floor(Math.random()*items.length)]:"Enter at least one chapter, each on a new line.";});
$("n-export-run").addEventListener("click",async()=>{try{const bundle={exported_at:new Date().toISOString(),tasks:await getRows("study_tasks"),notes:await getRows("study_notes"),sessions:await getRows("study_sessions"),flashcards:await getRows("study_flashcards"),attendance:await getRows("study_attendance"),exams:await getRows("study_exam_schedule"),chapters:await getRows("study_chapter_progress"),reading:await getRows("study_reading_log"),journal:await getRows("study_journal"),habits:await getRows("study_habits"),projects:await getRows("study_projects"),lab_notes:await getRows("study_lab_logs")};const blob=new Blob([JSON.stringify(bundle,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="studyhub-backup-"+new Date().toISOString().slice(0,10)+".json";a.click();URL.revokeObjectURL(url);$("n-export-result").textContent="Backup downloaded. Store it somewhere private."; }catch(err){$("n-export-result").textContent="Export failed: "+err.message;}});
const previousRefreshWithNext=refreshAll;refreshAll=async function(){await previousRefreshWithNext();try{await nextLoad();}catch(e){notify("Could not load new study records: "+e.message);}};


/* StudyHub STEM Toolbox */
const xNum=id=>{const v=Number($(id).value);if($(id).value.trim()===""||!Number.isFinite(v))throw Error("Please enter valid numbers.");return v;};
const xOut=(id,msg)=>{$(id).textContent=msg;};
const xRun=(button,fn)=>$(button).addEventListener("click",()=>{try{fn();}catch(e){const out=$(button.replace("-go","-out"));if(out)out.textContent=e.message;}});
const xGcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=b;b=a%b;a=t;}return a||1;};
xRun("x-ohm-go",()=>{const a=xNum("x-ohm-a"),b=xNum("x-ohm-b"),m=$("x-ohm-mode").value;const v=m==="v"?a*b:m==="i"?(b===0?NaN:a/b):(b===0?NaN:a/b);xOut("x-ohm-out",Number.isFinite(v)?"Result: "+v.toFixed(6)+(m==="v"?" V":m==="i"?" A":" Ω"):"Second value must not be zero.");});
xRun("x-speed-go",()=>{const a=xNum("x-speed-a"),b=xNum("x-speed-b"),m=$("x-speed-mode").value;const v=m==="s"?(b===0?NaN:a/b):m==="d"?a*b:(b===0?NaN:a/b);xOut("x-speed-out",Number.isFinite(v)?"Result: "+v.toFixed(6)+(m==="s"?" m/s":m==="d"?" m":" s"):"The divisor must not be zero.");});
xRun("x-density-go",()=>{const m=xNum("x-density-m"),v=xNum("x-density-v");xOut("x-density-out",v>0?"Density: "+(m/v).toFixed(6)+" kg/m³":"Volume must be greater than zero.");});
xRun("x-force-go",()=>xOut("x-force-out","Force: "+(xNum("x-force-m")*xNum("x-force-a")).toFixed(6)+" N"));
xRun("x-work-go",()=>xOut("x-work-out","Work: "+(xNum("x-work-f")*xNum("x-work-d")).toFixed(6)+" J"));
xRun("x-pressure-go",()=>{const f=xNum("x-pressure-f"),a=xNum("x-pressure-a");xOut("x-pressure-out",a>0?"Pressure: "+(f/a).toFixed(6)+" Pa":"Area must be greater than zero.");});
xRun("x-wave-go",()=>xOut("x-wave-out","Wave speed: "+(xNum("x-wave-f")*xNum("x-wave-l")).toFixed(6)+" m/s"));
xRun("x-lens-go",()=>{const f=xNum("x-lens-f"),u=xNum("x-lens-u"),den=1/f+1/u;if(!f||!u||!den){xOut("x-lens-out","Focal length and object distance must be non-zero.");return;}xOut("x-lens-out","Image distance v: "+(1/den).toFixed(6)+" (same distance unit)");});
xRun("x-power-go",()=>xOut("x-power-out","Electrical power: "+(xNum("x-power-v")*xNum("x-power-i")).toFixed(6)+" W"));
const atomicMass={H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.18,Na:22.99,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.948,K:39.098,Ca:40.078,Fe:55.845,Cu:63.546,Zn:65.38,Ag:107.868,Au:196.967,Hg:200.592,Pb:207.2};
xRun("x-molar-go",()=>{const formula=$("x-molar-formula").value.trim();if(!formula||!/^(?:[A-Z][a-z]?\d*)+$/.test(formula))throw Error("Use a simple formula such as H2O or NaCl.");let total=0;for(const match of formula.matchAll(/([A-Z][a-z]?)(\d*)/g)){const mass=atomicMass[match[1]];if(!mass)throw Error("Element not in this quick reference: "+match[1]);total+=mass*(Number(match[2])||1);}xOut("x-molar-out","Molar mass: "+total.toFixed(3)+" g/mol");});
xRun("x-percent-go",()=>{const a=xNum("x-percent-old"),b=xNum("x-percent-new");xOut("x-percent-out",a===0?"Original value cannot be zero.":"Change: "+(((b-a)/Math.abs(a))*100).toFixed(2)+"% ("+(b>=a?"increase":"decrease")+")");});
xRun("x-fr-go",()=>{let a=xNum("x-fr-a"),b=xNum("x-fr-b"),c=xNum("x-fr-c"),d=xNum("x-fr-d"),op=$("x-fr-op").value;if(![a,b,c,d].every(Number.isInteger))throw Error("Use whole numbers for all fraction parts.");if(!b||!d)throw Error("Denominators cannot be zero.");let n,den;if(op==="+"){n=a*d+c*b;den=b*d;}else if(op==="-"){n=a*d-c*b;den=b*d;}else if(op==="*"){n=a*c;den=b*d;}else{if(c===0)throw Error("Cannot divide by zero.");n=a*d;den=b*c;}const g=xGcd(n,den);n/=g;den/=g;if(den<0){n=-n;den=-den;}xOut("x-fr-out","Answer: "+n+"/"+den+(den===1?" ( = "+n+" )":""));});
xRun("x-ratio-go",()=>{const a=xNum("x-ratio-a"),b=xNum("x-ratio-b");if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||(a===0&&b===0))throw Error("Enter non-negative whole numbers, not both zero.");const g=xGcd(a,b);xOut("x-ratio-out","Simplest ratio: "+(a/g)+":"+(b/g));});
xRun("x-sci-go",()=>{const n=xNum("x-sci-value");xOut("x-sci-out",n===0?"0":n.toExponential(6));});
xRun("x-bin-go",()=>{const s=$("x-bin-value").value.trim(),m=$("x-bin-mode").value;if(m==="to10"){if(!/^[01]+$/.test(s))throw Error("Enter binary digits using only 0 and 1.");const n=parseInt(s,2);xOut("x-bin-out","Decimal: "+n);}else{if(!/^-?\d+$/.test(s))throw Error("Enter a whole decimal number.");xOut("x-bin-out","Binary: "+(Number(s)<0?"-":"")+Math.abs(Number(s)).toString(2));}});
xRun("x-prime-go",()=>{let n=xNum("x-prime-value");if(!Number.isSafeInteger(n)||n<2)throw Error("Enter a whole number from 2 upwards.");const original=n,f=[];for(let p=2;p*p<=n&&p<100000;p+=(p===2?1:2)){while(n%p===0){f.push(p);n/=p;}}if(n>1)f.push(n);xOut("x-prime-out","Prime factors of "+original+": "+f.join(" × "));});
xRun("x-hcf-go",()=>{const a=xNum("x-hcf-a"),b=xNum("x-hcf-b");if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<1||b<1)throw Error("Enter positive whole numbers.");const g=xGcd(a,b);xOut("x-hcf-out","HCF: "+g+" • LCM: "+(a/g*b));});
xRun("x-pyth-go",()=>{const a=xNum("x-pyth-a"),b=xNum("x-pyth-b"),m=$("x-pyth-mode").value;if(a<=0||b<=0)throw Error("Enter positive side lengths.");if(m==="c")xOut("x-pyth-out","Hypotenuse: "+Math.hypot(a,b).toFixed(6));else if(b<=a)xOut("x-pyth-out","Hypotenuse c must be longer than side a.");else xOut("x-pyth-out","Missing side: "+Math.sqrt(b*b-a*a).toFixed(6));});
xRun("x-quad-go",()=>{const a=xNum("x-quad-a"),b=xNum("x-quad-b"),c=xNum("x-quad-c");if(a===0)throw Error("Coefficient a cannot be zero.");const d=b*b-4*a*c;if(d>=0){const r1=(-b+Math.sqrt(d))/(2*a),r2=(-b-Math.sqrt(d))/(2*a);xOut("x-quad-out","Roots: x₁ = "+r1.toFixed(6)+", x₂ = "+r2.toFixed(6));}else{xOut("x-quad-out","Complex roots: "+(-b/(2*a)).toFixed(6)+" ± "+(Math.sqrt(-d)/(2*Math.abs(a))).toFixed(6)+"i");}});

/* StudyHub next tools: browser-local helpers */
const zStore={get(k,d){try{return JSON.parse(localStorage.getItem("studyhub_"+k))??d}catch{return d}},set(k,v){try{localStorage.setItem("studyhub_"+k,JSON.stringify(v))}catch{notify("Could not save in this browser.")}}};
const zVal=id=>{const v=$(id).value.trim();if(!v)throw Error("Please complete all fields.");const n=Number(v);if(!Number.isFinite(n))throw Error("Enter a valid number.");return n};
const zShow=(id,s)=>$(id).textContent=s;
function zRenderRevision(){const host=$("z-revision-list"),items=zStore.get("revision",[]);host.replaceChildren();if(!items.length)host.append(el("p","empty-state","No revision items yet."));items.forEach((it,i)=>{const row=el("div","item"),cb=el("input","check-button"),main=el("div","item-main"),del=el("button","icon-button","Delete");cb.type="checkbox";cb.checked=it.done;cb.addEventListener("change",()=>{items[i].done=cb.checked;zStore.set("revision",items);zRenderRevision()});main.append(el("div","item-title",it.title),el("div","item-meta",it.subject||"General"));if(it.done)row.classList.add("done");del.addEventListener("click",()=>{items.splice(i,1);zStore.set("revision",items);zRenderRevision()});row.append(cb,main,del);host.append(row)})}
$("z-revision-form").addEventListener("submit",e=>{e.preventDefault();const a=zStore.get("revision",[]);a.push({title:$("z-revision-task").value.trim(),subject:$("z-revision-subject").value.trim(),done:false});zStore.set("revision",a);e.target.reset();zRenderRevision()});zRenderRevision();
function zRenderGoals(){const host=$("z-goal-list"),items=zStore.get("goals",[]);host.replaceChildren();if(!items.length)host.append(el("p","empty-state","Set a weekly target for each subject."));items.forEach((g,i)=>{const row=el("div","item"),main=el("div","item-main"),del=el("button","icon-button","Delete");main.append(el("div","item-title",g.subject),el("div","item-meta",g.minutes+" minutes per week"));del.addEventListener("click",()=>{items.splice(i,1);zStore.set("goals",items);zRenderGoals()});row.append(main,del);host.append(row)})}
$("z-goal-form").addEventListener("submit",e=>{e.preventDefault();const a=zStore.get("goals",[]),subject=$("z-goal-subject").value.trim(),minutes=Number($("z-goal-minutes").value);if(!Number.isInteger(minutes)||minutes<1||minutes>1440){notify("Enter a weekly target from 1 to 1440 minutes.");return}const old=a.findIndex(x=>x.subject.toLowerCase()===subject.toLowerCase());if(old>=0)a[old].minutes=minutes;else a.push({subject,minutes});zStore.set("goals",a);e.target.reset();zRenderGoals()});zRenderGoals();
const zChecks=["I reviewed every chapter","I practised important questions","I checked formulas and definitions","I revised difficult topics","I prepared stationery and materials","I planned enough rest before the exam"];const zHost=$("z-readiness-list");zChecks.forEach((s,i)=>{const lab=el("label","quiz-option"),cb=el("input");cb.type="checkbox";cb.checked=!!zStore.get("readiness",[])[i];cb.addEventListener("change",()=>{const a=zStore.get("readiness",[]);a[i]=cb.checked;zStore.set("readiness",a);zReadiness()});lab.append(cb,document.createTextNode(s));zHost.append(lab)});function zReadiness(){const a=zStore.get("readiness",[]),n=zChecks.filter((_,i)=>a[i]).length;zShow("z-readiness-result",n+" of "+zChecks.length+" preparation steps completed.");}zReadiness();
$("z-word-text").addEventListener("input",()=>{const s=$("z-word-text").value;zShow("z-word-count",s.trim()?s.trim().split(/\s+/).length:0);zShow("z-char-count",s.length);zShow("z-sentence-count",(s.match(/[.!?]+(?=\s|$)/g)||[]).length)});
$("z-reading-text").addEventListener("input",()=>{const s=$("z-reading-text").value.trim(),n=s?s.split(/\s+/).length:0;zShow("z-reading-result",n?("About "+Math.max(1,Math.ceil(n/200))+" minute(s) at 200 words per minute."): "Estimated time appears here.")});
$("z-stats-run").addEventListener("click",()=>{try{const a=$("z-stats-values").value.split(",").map(x=>Number(x.trim()));if(!a.length||a.some(x=>!Number.isFinite(x))||$("z-stats-values").value.trim()==="")throw Error("Enter numbers separated by commas.");const s=[...a].sort((x,y)=>x-y),m=s[Math.floor(s.length/2)],mean=a.reduce((x,y)=>x+y,0)/a.length,mid=s.length%2?m:(s[s.length/2-1]+m)/2,counts=new Map();a.forEach(x=>counts.set(x,(counts.get(x)||0)+1));const max=Math.max(...counts.values()),modes=max===1?["No repeated mode"]: [...counts].filter(x=>x[1]===max).map(x=>x[0]);zShow("z-stats-result","Mean: "+mean.toFixed(4)+" • Median: "+mid+" • Mode: "+modes.join(", "))}catch(e){zShow("z-stats-result",e.message)}});
$("z-trig-run").addEventListener("click",()=>{try{const a=zVal("z-trig-angle"),f=$("z-trig-function").value,r=a*Math.PI/180,v=f==="sin"?Math.sin(r):f==="cos"?Math.cos(r):Math.tan(r);if(f==="tan"&&Math.abs(Math.cos(r))<1e-10)throw Error("Tangent is undefined at this angle.");zShow("z-trig-result",f+"("+a+"°) = "+v.toFixed(8))}catch(e){zShow("z-trig-result",e.message)}});
$("z-log-run").addEventListener("click",()=>{try{const n=zVal("z-log-value"),b=zVal("z-log-base");if(n<=0||b<=0||b===1)throw Error("Number and base must be positive; base cannot be 1.");zShow("z-log-result","log base "+b+" of "+n+" = "+(Math.log(n)/Math.log(b)).toFixed(8))}catch(e){zShow("z-log-result",e.message)}});
$("z-coordinate-run").addEventListener("click",()=>{try{const x1=zVal("z-x1"),y1=zVal("z-y1"),x2=zVal("z-x2"),y2=zVal("z-y2");zShow("z-coordinate-result","Distance: "+Math.hypot(x2-x1,y2-y1).toFixed(6)+" • Midpoint: ("+((x1+x2)/2)+", "+((y1+y2)/2)+")")}catch(e){zShow("z-coordinate-result",e.message)}});
$("z-discount-run").addEventListener("click",()=>{try{const p=zVal("z-price"),d=zVal("z-discount");if(p<0||d<0||d>100)throw Error("Price must be non-negative and discount 0–100%.");zShow("z-discount-result","Discount: "+(p*d/100).toFixed(2)+" • Final price: "+(p*(1-d/100)).toFixed(2))}catch(e){zShow("z-discount-result",e.message)}});
$("z-temp-run").addEventListener("click",()=>{try{const v=zVal("z-temp-value"),m=$("z-temp-mode").value;let r,u;if(m==="c-f"){r=v*9/5+32;u="°F"}else if(m==="f-c"){r=(v-32)*5/9;u="°C"}else if(m==="c-k"){r=v+273.15;u="K"}else{r=v-273.15;u="°C"}if((m==="c-k"&&r<0)||(m==="k-c"&&v<0))throw Error("Temperature cannot be below absolute zero.");zShow("z-temp-result","Converted: "+r.toFixed(3)+" "+u)}catch(e){zShow("z-temp-result",e.message)}});
$("z-time-run").addEventListener("click",()=>{const a=$("z-time-start").value,b=$("z-time-end").value;if(!a||!b){zShow("z-time-result","Choose both times.");return}let s=Number(a.slice(0,2))*60+Number(a.slice(3)),e=Number(b.slice(0,2))*60+Number(b.slice(3));if(e<s)e+=1440;const d=e-s;zShow("z-time-result",Math.floor(d/60)+" hour(s) "+(d%60)+" minute(s). (End time is treated as next day if earlier.)")});
$("z-roman-run").addEventListener("click",()=>{try{let n=zVal("z-roman-value");if(!Number.isInteger(n)||n<1||n>3999)throw Error("Enter a whole number from 1 to 3999.");const vals=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let out="";for(const [v,s] of vals)while(n>=v){out+=s;n-=v}zShow("z-roman-result",out)}catch(e){zShow("z-roman-result",e.message)}});
$("z-linear-run").addEventListener("click",()=>{try{const a=zVal("z-linear-a"),b=zVal("z-linear-b"),c=zVal("z-linear-c");if(a===0){zShow("z-linear-result",b===c?"Every value of x is a solution.":"No solution.");return}zShow("z-linear-result","x = "+((c-b)/a).toFixed(8))}catch(e){zShow("z-linear-result",e.message)}});
$("z-base-run").addEventListener("click",()=>{const s=$("z-base-value").value.trim(),from=Number($("z-base-from").value),to=Number($("z-base-to").value);if(!s){zShow("z-base-result","Enter a number.");return}const n=parseInt(s,from);if(!Number.isSafeInteger(n)||n.toString(from)!==s.toLowerCase()){zShow("z-base-result","Invalid whole number for the selected input base.");return}zShow("z-base-result","Result: "+n.toString(to).toUpperCase())});


/* Additional StudyHub tools - browser-local storage */
const z2={get(k,d){try{return JSON.parse(localStorage.getItem("studyhub2_"+k))??d}catch{return d}},set(k,v){localStorage.setItem("studyhub2_"+k,JSON.stringify(v))}};
const z2v=id=>{const s=$(id).value.trim();if(!s)throw Error("Complete the required fields.");const n=Number(s);if(!Number.isFinite(n))throw Error("Enter valid numbers.");return n};
const z2out=(id,s)=>$(id).textContent=s;
function z2list(id,items,formatter,onDelete){const host=$(id);host.replaceChildren();if(!items.length){host.append(el("p","empty-state","Nothing saved yet."));return}items.forEach((v,i)=>{const row=el("div","item"),main=el("div","item-main"),del=el("button","icon-button","Delete");main.append(el("div","item-title",formatter(v)));del.addEventListener("click",()=>onDelete(i));row.append(main,del);host.append(row)})}
function z2renderTT(){const a=z2.get("tt",[]);z2list("z-tt-list",a,x=>x.day+" • "+x.time+" — "+x.subject,i=>{a.splice(i,1);z2.set("tt",a);z2renderTT()})}
$("z-tt-add").addEventListener("click",()=>{const day=$("z-tt-day").value.trim(),time=$("z-tt-time").value.trim(),subject=$("z-tt-subject").value.trim();if(!day||!time||!subject){notify("Enter the day, time and subject.");return}const a=z2.get("tt",[]);a.push({day,time,subject});z2.set("tt",a);$("z-tt-day").value=$("z-tt-time").value=$("z-tt-subject").value="";z2renderTT()});z2renderTT();
function z2renderPriority(){const a=z2.get("priority",[]).sort((x,y)=>y.level-x.level);z2list("z-pr-list",a,x=>x.topic+" — "+["","Easy","Medium","High priority"][x.level],i=>{a.splice(i,1);z2.set("priority",a);z2renderPriority()})}
$("z-pr-add").addEventListener("click",()=>{const topic=$("z-pr-topic").value.trim();if(!topic){notify("Enter a topic.");return}const a=z2.get("priority",[]);a.push({topic,level:Number($("z-pr-level").value)});z2.set("priority",a);$("z-pr-topic").value="";z2renderPriority()});z2renderPriority();
$("z-reflection-save").addEventListener("click",()=>{const v=$("z-reflection-text").value.trim();if(!v){notify("Write a reflection first.");return}const a=z2.get("reflections",[]);a.unshift({date:new Date().toLocaleDateString(),text:v});z2.set("reflections",a.slice(0,30));z2out("z-reflection-status","Saved on "+a[0].date+" in this browser.")});
function z2renderVocab(){const a=z2.get("vocab",[]);z2list("z-vocab-list",a,x=>x.word+" — "+x.meaning+(x.example?" | "+x.example:""),i=>{a.splice(i,1);z2.set("vocab",a);z2renderVocab()})}
$("z-vocab-add").addEventListener("click",()=>{const word=$("z-vocab-word").value.trim(),meaning=$("z-vocab-meaning").value.trim(),example=$("z-vocab-example").value.trim();if(!word||!meaning){notify("Enter a word and its meaning.");return}const a=z2.get("vocab",[]);a.push({word,meaning,example});z2.set("vocab",a);$("z-vocab-word").value=$("z-vocab-meaning").value=$("z-vocab-example").value="";z2renderVocab()});z2renderVocab();
let z2spell=[],z2spellIndex=0,z2spellScore=0;
$("z-spell-start").addEventListener("click",()=>{z2spell=$("z-spell-words").value.split(/\n/).map(x=>x.trim()).filter(Boolean);z2spellIndex=0;z2spellScore=0;z2spellNext()});
function z2spellNext(){const host=$("z-spell-area");host.replaceChildren();if(!z2spell.length){host.textContent="Enter at least one word.";return}if(z2spellIndex>=z2spell.length){host.textContent="Practice complete: "+z2spellScore+" / "+z2spell.length+" correct.";return}const word=z2spell[z2spellIndex],hint=el("p","item-meta","Word "+(z2spellIndex+1)+" of "+z2spell.length+" — listen to someone read it, or cover the list and type it from memory."),input=el("input");input.placeholder="Type the word";const btn=el("button","button button-primary","Check");btn.addEventListener("click",()=>{const ok=input.value.trim().toLowerCase()===word.toLowerCase();if(ok)z2spellScore++;notify(ok?"Correct!":"Correct spelling: "+word);z2spellIndex++;z2spellNext()});host.append(hint,input,btn)}
$("z-case-run").addEventListener("click",()=>{const s=$("z-case-input").value,m=$("z-case-mode").value;let o=s;if(m==="upper")o=s.toUpperCase();if(m==="lower")o=s.toLowerCase();if(m==="title")o=s.toLowerCase().replace(/\b\w/g,x=>x.toUpperCase());if(m==="sentence")o=s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,x=>x.toUpperCase());$("z-case-output").value=o});
$("z-freq-run").addEventListener("click",()=>{const s=$("z-freq-input").value.toLowerCase(),m={};for(const ch of s){if(/[a-z]/.test(ch))m[ch]=(m[ch]||0)+1}const out=Object.entries(m).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>k+": "+v).join(" • ");z2out("z-freq-result",out||"No letters found.")});
$("z-fdp-run").addEventListener("click",()=>{try{const n=z2v("z-fdp-num"),d=$("z-fdp-den").value.trim(),m=$("z-fdp-mode").value;let dec;if(m==="fraction"){if(!d||!Number.isFinite(Number(d))||Number(d)===0)throw Error("Enter a non-zero denominator.");dec=n/Number(d)}else if(m==="decimal")dec=n;else dec=n/100;if(m==="percent")z2out("z-fdp-result",dec+" as a decimal • "+(dec*100)+"%");else z2out("z-fdp-result","Decimal: "+dec+" • Percent: "+(dec*100)+"%")}catch(e){z2out("z-fdp-result",e.message)}});
$("z-prop-run").addEventListener("click",()=>{try{const a=z2v("z-prop-a"),b=z2v("z-prop-b"),c=z2v("z-prop-c");if(a===0)throw Error("a cannot be zero.");z2out("z-prop-result","x = "+(b*c/a))}catch(e){z2out("z-prop-result",e.message)}});
$("z-ar-run").addEventListener("click",()=>{try{const a=z2v("z-ar-a"),d=z2v("z-ar-d"),n=z2v("z-ar-n");if(!Number.isInteger(n)||n<1)throw Error("n must be a positive whole number.");z2out("z-ar-result","nth term: "+(a+(n-1)*d)+" • Sum of first n terms: "+(n/2*(2*a+(n-1)*d)))}catch(e){z2out("z-ar-result",e.message)}});
$("z-ge-run").addEventListener("click",()=>{try{const a=z2v("z-ge-a"),r=z2v("z-ge-r"),n=z2v("z-ge-n");if(!Number.isInteger(n)||n<1)throw Error("n must be a positive whole number.");const v=a*Math.pow(r,n-1);z2out("z-ge-result",Number.isFinite(v)?"nth term: "+v:"Result is outside the supported numeric range.")}catch(e){z2out("z-ge-result",e.message)}});
$("z-her-run").addEventListener("click",()=>{try{const a=z2v("z-her-a"),b=z2v("z-her-b"),c=z2v("z-her-c"),s=(a+b+c)/2;if(a<=0||b<=0||c<=0||a+b<=c||a+c<=b||b+c<=a)throw Error("These sides do not form a valid triangle.");z2out("z-her-result","Area = "+Math.sqrt(s*(s-a)*(s-b)*(s-c)).toFixed(6)+" square units.")}catch(e){z2out("z-her-result",e.message)}});
$("z-circle-run").addEventListener("click",()=>{try{const r=z2v("z-circle-r");if(r<0)throw Error("Radius cannot be negative.");z2out("z-circle-result","Circumference: "+(2*Math.PI*r).toFixed(6)+" • Area: "+(Math.PI*r*r).toFixed(6))}catch(e){z2out("z-circle-result",e.message)}});
$("z-vol-run").addEventListener("click",()=>{try{const a=z2v("z-vol-a"),shape=$("z-vol-shape").value;let v;if(a<0)throw Error("Measurements cannot be negative.");if(shape==="cube")v=a**3;if(shape==="cuboid"){const b=z2v("z-vol-b"),c=z2v("z-vol-c");if(b<0||c<0)throw Error("Measurements cannot be negative.");v=a*b*c}if(shape==="cylinder"){const c=z2v("z-vol-c");if(c<0)throw Error("Height cannot be negative.");v=Math.PI*a*a*c}if(shape==="sphere")v=4*Math.PI*a**3/3;z2out("z-vol-result","Volume = "+v.toFixed(6)+" cubic units.")}catch(e){z2out("z-vol-result",e.message)}});
$("z-break-run").addEventListener("click",()=>{try{const f=z2v("z-break-focus"),r=z2v("z-break-rest"),n=z2v("z-break-cycles");if(f>180||r>60||!Number.isInteger(n)||n>12||f<1||r<1||n<1)throw Error("Use focus 1–180 min, break 1–60 min and 1–12 cycles.");const host=$("z-break-result");host.replaceChildren();for(let i=1;i<=n;i++)host.append(el("div","item", "Cycle "+i+": Focus "+f+" min, then break "+r+" min"+(i===n?"":".")));host.append(el("p","item-meta","Total planned time: "+(n*f+(n-1)*r)+" minutes (no break after final cycle)."))}catch(e){z2out("z-break-result",e.message)}});
$("z-gp-run").addEventListener("click",()=>{try{const name=$("z-gp-name").value.trim(),total=z2v("z-gp-total"),done=z2v("z-gp-done");if(!name||total<=0||done<0)throw Error("Enter a goal, positive target and non-negative progress.");const pct=Math.min(100,done/total*100),host=$("z-gp-result");host.replaceChildren(el("p","item-title",name+": "+pct.toFixed(1)+"%"));const bar=el("progress");bar.max=100;bar.value=pct;host.append(bar,el("p","item-meta",done+" / "+total+" completed."))}catch(e){z2out("z-gp-result",e.message)}});


/* StudyHub maths extension pack — calculations run locally in the browser. */
function nVal(id){const s=$(id).value.trim();if(s==="")throw Error("Complete all required fields.");const n=Number(s);if(!Number.isFinite(n))throw Error("Enter valid numbers.");return n}
function nOut(id,msg){$(id).textContent=msg}
function nFact(n){let v=1;for(let i=2;i<=n;i++)v*=i;return v}
$("n-prob-run").addEventListener("click",()=>{try{const f=nVal("n-prob-fav"),t=nVal("n-prob-total");if(!Number.isInteger(f)||!Number.isInteger(t)||t<1||f<0||f>t)throw Error("Use whole numbers with 0 ≤ favourable ≤ total.");nOut("n-prob-result","Probability = "+f+"/"+t+" = "+(f/t).toFixed(6)+" ("+(100*f/t).toFixed(2)+"%).")}catch(e){nOut("n-prob-result",e.message)}});
$("n-pc-run").addEventListener("click",()=>{try{const n=nVal("n-pc-n"),r=nVal("n-pc-r");if(!Number.isInteger(n)||!Number.isInteger(r)||n<0||r<0||r>n||n>170)throw Error("Enter whole numbers where 0 ≤ r ≤ n ≤ 170.");let p=1,c=1;for(let i=0;i<r;i++){p*=n-i;c=c*(n-i)/(i+1)}nOut("n-pc-result","Permutation nPr = "+p.toLocaleString()+"\nCombination nCr = "+Math.round(c).toLocaleString())}catch(e){nOut("n-pc-result",e.message)}});
$("n-int-run").addEventListener("click",()=>{try{const p=nVal("n-int-p"),r=nVal("n-int-r"),t=nVal("n-int-t");if(p<0||r<0||t<0)throw Error("Values cannot be negative.");const amount=$("n-int-mode").value==="simple"?p*r*t/100:p*Math.pow(1+r/100,t)-p;nOut("n-int-result","Interest: "+amount.toFixed(2)+"\nTotal amount: "+(p+amount).toFixed(2)+( $("n-int-mode").value==="compound"?" (compounded yearly)":""))}catch(e){nOut("n-int-result",e.message)}});
$("n-fact-run").addEventListener("click",()=>{try{const n=nVal("n-fact-value");if(!Number.isInteger(n)||n<0||n>170)throw Error("Enter a whole number from 0 to 170.");nOut("n-fact-result",n+"! = "+nFact(n).toLocaleString())}catch(e){nOut("n-fact-result",e.message)}});
$("n-slope-run").addEventListener("click",()=>{try{const x1=nVal("n-slope-x1"),y1=nVal("n-slope-y1"),x2=nVal("n-slope-x2"),y2=nVal("n-slope-y2");if(x2===x1){nOut("n-slope-result","Undefined slope: the line is vertical.");return}nOut("n-slope-result","Slope m = (y₂ − y₁)/(x₂ − x₁) = "+((y2-y1)/(x2-x1)).toFixed(8))}catch(e){nOut("n-slope-result",e.message)}});
$("n-sa-run").addEventListener("click",()=>{try{const a=nVal("n-sa-a"),shape=$("n-sa-shape").value;if(a<0)throw Error("Measurements cannot be negative.");let s;if(shape==="cube")s=6*a*a;if(shape==="cuboid"){const b=nVal("n-sa-b"),c=nVal("n-sa-c");if(b<0||c<0)throw Error("Measurements cannot be negative.");s=2*(a*b+b*c+a*c)}if(shape==="cylinder"){const h=nVal("n-sa-c");if(h<0)throw Error("Height cannot be negative.");s=2*Math.PI*a*(a+h)}if(shape==="sphere")s=4*Math.PI*a*a;nOut("n-sa-result","Total surface area = "+s.toFixed(6)+" square units.")}catch(e){nOut("n-sa-result",e.message)}});
$("n-vec-run").addEventListener("click",()=>{try{const ax=nVal("n-vec-ax"),ay=nVal("n-vec-ay"),bx=nVal("n-vec-bx"),by=nVal("n-vec-by");nOut("n-vec-result","A + B = ("+(ax+bx)+", "+(ay+by)+")\n|A| = "+Math.hypot(ax,ay).toFixed(6)+" • |B| = "+Math.hypot(bx,by).toFixed(6)+"\nA · B = "+(ax*bx+ay*by))}catch(e){nOut("n-vec-result",e.message)}});
$("n-mat-run").addEventListener("click",()=>{try{const a=nVal("n-mat-a"),b=nVal("n-mat-b"),c=nVal("n-mat-c"),d=nVal("n-mat-d"),det=a*d-b*c;if(det===0){nOut("n-mat-result","Determinant = 0. The matrix has no inverse.");return}nOut("n-mat-result","Determinant = "+det+"\nInverse = [ "+(d/det).toFixed(5)+"  "+(-b/det).toFixed(5)+" ; "+(-c/det).toFixed(5)+"  "+(a/det).toFixed(5)+" ]")}catch(e){nOut("n-mat-result",e.message)}});
$("n-quart-run").addEventListener("click",()=>{try{const a=$("n-quart-values").value.split(",").map(x=>Number(x.trim()));if(!a.length||a.some(x=>!Number.isFinite(x))||$("n-quart-values").value.trim()==="")throw Error("Enter comma-separated numbers.");a.sort((x,y)=>x-y);const med=x=>{const m=Math.floor(x.length/2);return x.length%2?x[m]:(x[m-1]+x[m])/2};const mid=Math.floor(a.length/2),lower=a.slice(0,mid),upper=a.slice(Math.ceil(a.length/2));nOut("n-quart-result","Minimum: "+a[0]+" • Q1: "+(lower.length?med(lower):"—")+" • Median: "+med(a)+" • Q3: "+(upper.length?med(upper):"—")+" • Maximum: "+a[a.length-1]+"\nRange: "+(a[a.length-1]-a[0])+" (median-of-halves method).")}catch(e){nOut("n-quart-result",e.message)}});
$("n-fn-run").addEventListener("click",()=>{try{const m=nVal("n-fn-m"),c=nVal("n-fn-c"),start=nVal("n-fn-start"),end=nVal("n-fn-end");if(!Number.isInteger(start)||!Number.isInteger(end)||end<start||end-start>20)throw Error("Use whole-number x values with end ≥ start and no more than 21 rows.");const rows=[];for(let x=start;x<=end;x++)rows.push("x = "+x+" → y = "+(m*x+c));nOut("n-fn-result","y = mx + c\n"+rows.join("\n"))}catch(e){nOut("n-fn-result",e.message)}});


/* StudyHub Community 3.0: profiles, friend-only messages, rooms, reports and notifications. */
let c3FriendRows=[],c3ActiveRoom=null,c3Channels=[],c3RealtimeUser=null,c3SelectedAvatar=null,c3AvatarUrl="";
const c3Status=(id,msg)=>{const n=$(id);if(n)n.textContent=msg;};
const c3Avatar=(profile)=>{if(!profile?.avatar_url)return null;const img=el("img","community-avatar");img.src=profile.avatar_url;img.alt="";img.loading="lazy";return img;};
const c3Report=(type,id)=>{$("c3-report-type").value=type;$("c3-report-id").value=id;$("c3-report-form").scrollIntoView({behavior:"smooth",block:"center"});notify("Report form prepared. Add a reason and submit.");};
async function c3Profiles(ids){
 const unique=[...new Set((ids||[]).filter(Boolean))];
 if(!unique.length)return [];
 const {data,error}=await db.from("study_profiles").select("user_id,username,display_name,class_level,avatar_url").in("user_id",unique);
 if(error)throw error;
 return data||[];
}
async function c3LoadProfile(){
 const {data,error}=await db.from("study_profiles").select("*").eq("user_id",currentUser.id).maybeSingle();
 if(error)throw error;
 if(data){
  $("c3-username").value=data.username;$("c3-display-name").value=data.display_name;
  $("c3-class").value=data.class_level||"";$("c3-bio").value=data.bio||"";
  c3Status("c3-profile-status","Profile saved as @"+data.username+".");
 }else{
  $("c3-username").value="";$("c3-display-name").value="";
  $("c3-class").value="";$("c3-bio").value="";
  c3Status("c3-profile-status","Create a profile to appear in the student directory.");
 }
}
async function c3LoadFriends(){
 const {data,error}=await db.from("study_friend_requests").select("id,requester_id,recipient_id,status,created_at").order("created_at",{ascending:false}).limit(100);
 if(error)throw error;
 c3FriendRows=data||[];
 const ids=c3FriendRows.flatMap(x=>[x.requester_id,x.recipient_id]);
 const profiles=await c3Profiles(ids),byId=new Map(profiles.map(p=>[p.user_id,p]));
 const reqHost=$("c3-requests"),friendHost=$("c3-friends"),select=$("c3-dm-friend");
 reqHost.replaceChildren();friendHost.replaceChildren();
 const old=select.value;select.replaceChildren(new Option("Choose a friend",""));
 const friends=c3FriendRows.filter(x=>x.status==="accepted").map(x=>x.requester_id===currentUser.id?x.recipient_id:x.requester_id);
 [...new Set(friends)].forEach(id=>{const p=byId.get(id);if(!p)return;select.append(new Option((p.display_name||p.username)+" (@"+p.username+")",id));});
 if([...select.options].some(o=>o.value===old))select.value=old;
 const incoming=c3FriendRows.filter(x=>x.recipient_id===currentUser.id&&x.status==="pending");
 const outgoing=c3FriendRows.filter(x=>x.requester_id===currentUser.id&&x.status==="pending");
 if(!incoming.length&&!outgoing.length)reqHost.append(el("p","empty-state","No pending friend requests."));
 incoming.forEach(x=>{
  const p=byId.get(x.requester_id),row=el("div","item"),main=el("div","item-main");
  main.append(el("div","item-title",(p?.display_name||"Student")+" (@"+(p?.username||"unknown")+")"));
  const accept=el("button","button button-primary","Accept"),decline=el("button","button button-quiet","Decline");
  accept.addEventListener("click",async()=>{accept.disabled=decline.disabled=true;const {error}=await db.from("study_friend_requests").update({status:"accepted",updated_at:new Date().toISOString()}).eq("id",x.id);if(error)notify(error.message);else{notify("Friend request accepted.");await c3LoadFriends();await c3LoadNotifications();}});
  decline.addEventListener("click",async()=>{decline.disabled=accept.disabled=true;const {error}=await db.from("study_friend_requests").update({status:"declined",updated_at:new Date().toISOString()}).eq("id",x.id);if(error)notify(error.message);else await c3LoadFriends();});
  row.append(main,accept,decline);reqHost.append(row);
 });
 outgoing.forEach(x=>{const p=byId.get(x.recipient_id);reqHost.append(el("div","item","Request sent to @"+(p?.username||"student")+" · waiting for reply"));});
 const uniqueFriends=[...new Set(friends)];
 if(!uniqueFriends.length)friendHost.append(el("p","empty-state","No friends yet. Find a student by username above."));
 uniqueFriends.forEach(id=>{const p=byId.get(id);if(!p)return;const row=el("div","item"),main=el("div","item-main");main.append(el("div","item-title",(p.display_name||p.username)+" · @"+p.username),el("div","item-meta",p.class_level||"StudyHub student"));const message=el("button","button button-quiet","Message"),report=el("button","icon-button","Report profile"),remove=el("button","icon-button","Unfriend");message.addEventListener("click",()=>{select.value=id;select.dispatchEvent(new Event("change"));$("c3-dm-form").scrollIntoView({behavior:"smooth",block:"center"});});report.addEventListener("click",()=>c3Report("profile",id));remove.addEventListener("click",async()=>{if(!confirm("Remove this friend?"))return;const fr=c3FriendRows.find(x=>x.status==="accepted"&&((x.requester_id===currentUser.id&&x.recipient_id===id)||(x.requester_id===id&&x.recipient_id===currentUser.id)));if(!fr)return;const {error}=await db.from("study_friend_requests").delete().eq("id",fr.id);if(error)notify(error.message);else{if(select.value===id){select.value="";await c3LoadDirectMessages();}await c3LoadFriends();notify("Friend removed.");}});row.append(main,message,report,remove);friendHost.append(row);});
}
async function c3LoadDirectMessages(){
 const friendId=$("c3-dm-friend").value,host=$("c3-dm-messages");host.replaceChildren();
 if(!friendId){host.append(el("p","empty-state","Choose an accepted friend to open your private conversation."));return;}
 const filter="and(sender_id.eq."+currentUser.id+",recipient_id.eq."+friendId+"),and(sender_id.eq."+friendId+",recipient_id.eq."+currentUser.id+")";
 const {data,error}=await db.from("study_direct_messages").select("id,sender_id,recipient_id,body,created_at").or(filter).order("created_at",{ascending:true}).limit(60);
 if(error){host.append(el("p","item-meta","Messages unavailable: "+error.message));return;}
 const profiles=await c3Profiles((data||[]).map(m=>m.sender_id)),byId=new Map(profiles.map(p=>[p.user_id,p]));
 if(!data?.length)host.append(el("p","empty-state","No messages yet. Keep the conversation focused on learning."));
 (data||[]).forEach(m=>{
  const row=el("div","community-message"+(m.sender_id===currentUser.id?" mine":""));
  row.append(el("div","item-meta",(m.sender_id===currentUser.id?"You":byId.get(m.sender_id)?.display_name||"Friend")+" · "+new Date(m.created_at).toLocaleString()),el("div","community-message-body",m.body));
  const report=el("button","icon-button","Report");report.addEventListener("click",()=>c3Report("message",m.id));row.append(report);host.append(row);
 });
 host.scrollTop=host.scrollHeight;
}

async function c3LoadPublicChat(){
 const host=$("c3-public-chat-messages");
 if(!host)return;
 const wasNearBottom=host.scrollHeight-host.scrollTop-host.clientHeight<120;
 const {data,error}=await db.from("study_community_chat_messages").select("id,user_id,body,created_at").order("created_at",{ascending:false}).limit(100);
 host.replaceChildren();
 if(error){host.append(el("p","item-meta","Community chat unavailable: "+error.message));c3Status("c3-public-chat-status","Unavailable");return;}
 const rows=(data||[]).reverse();
 const profiles=await c3Profiles(rows.map(m=>m.user_id)),byId=new Map(profiles.map(p=>[p.user_id,p]));
 if(!rows.length)host.append(el("p","empty-state","No messages yet. Start with a helpful study question or idea."));
 rows.forEach(m=>{
  const profile=byId.get(m.user_id),row=el("article","community-message"+(m.user_id===currentUser.id?" mine":""));
  const header=el("div","community-message-header");
  header.append(el("span","community-username","@"+(profile?.username||"student")));
  header.append(el("span","community-display-name",profile?.display_name||"StudyHub student"));
  header.append(el("time","community-message-time",new Date(m.created_at).toLocaleString()));
  row.append(header,el("div","community-message-body",m.body));
  const actions=el("div","community-message-actions");
  const report=el("button","icon-button","Report");
  report.type="button";report.addEventListener("click",()=>c3Report("message",m.id));actions.append(report);
  if(m.user_id===currentUser.id){
   const remove=el("button","icon-button","Delete");
   remove.type="button";remove.addEventListener("click",async()=>{
    if(!confirm("Delete this message?"))return;
    const {error}=await db.from("study_community_chat_messages").delete().eq("id",m.id).eq("user_id",currentUser.id);
    if(error)notify(error.message);else await c3LoadPublicChat();
   });actions.append(remove);
  }
  row.append(actions);host.append(row);
 });
 if(wasNearBottom||rows.length===1)host.scrollTop=host.scrollHeight;
 c3Status("c3-public-chat-status","● Live chat");
}

async function c3LoadNotifications(){
 const {data,error}=await db.from("study_community_notifications").select("id,kind,title,body,target_type,target_id,read_at,created_at").order("created_at",{ascending:false}).limit(40);
 if(error)throw error;
 const host=$("c3-notifications");host.replaceChildren();const rows=data||[];
 $("c3-unread-count").textContent=String(rows.filter(x=>!x.read_at).length);
 if(!rows.length)host.append(el("p","empty-state","You're all caught up."));
 rows.forEach(n=>{
  const row=el("div","item"+(!n.read_at?" notification-unread":"")),main=el("div","item-main");
  main.append(el("div","item-title",n.title),el("div","item-meta",n.body+" · "+new Date(n.created_at).toLocaleString()));
  row.append(main);
  if(!n.read_at){const read=el("button","button button-quiet","Mark read");read.addEventListener("click",async()=>{const {error}=await db.from("study_community_notifications").update({read_at:new Date().toISOString()}).eq("id",n.id);if(error)notify(error.message);else await c3LoadNotifications();});row.append(read);}
  host.append(row);
 });
}
async function c3LoadRooms(){
 const [rooms,members]=await Promise.all([
  db.from("study_live_rooms").select("id,host_id,title,subject,description,starts_at,status,created_at").order("created_at",{ascending:false}).limit(40),
  db.from("study_live_room_members").select("room_id").eq("user_id",currentUser.id)
 ]);
 if(rooms.error)throw rooms.error;if(members.error)throw members.error;
 const joined=new Set((members.data||[]).map(x=>x.room_id)),host=$("c3-room-list");host.replaceChildren();
 const rows=rooms.data||[];
 if(!rows.length)host.append(el("p","empty-state","No open study rooms yet. Create one to start a study session."));
 rows.forEach(room=>{
  const row=el("div","item"),main=el("div","item-main");
  main.append(el("div","item-title",room.title),el("div","item-meta",[room.subject,room.description,room.starts_at?new Date(room.starts_at).toLocaleString():"Open now"].filter(Boolean).join(" · ")));
  const action=el("button","button button-primary",room.status==="closed"?"Closed":joined.has(room.id)?"Open room":"Join room");
  action.disabled=room.status==="closed";
  if(room.status!=="closed")action.addEventListener("click",async()=>{
   if(!joined.has(room.id)){const {error}=await db.from("study_live_room_members").insert({room_id:room.id,user_id:currentUser.id});if(error&&error.code!=="23505"){notify(error.message);return;}}
   await c3OpenRoom(room);
   await c3LoadRooms();
  });
  row.append(main,action);
  const report=el("button","icon-button","Report");report.addEventListener("click",()=>c3Report("room",room.id));row.append(report);
  if(room.host_id===currentUser.id&&room.status==="open"){const close=el("button","button button-quiet","Close room");close.addEventListener("click",async()=>{const {error}=await db.from("study_live_rooms").update({status:"closed"}).eq("id",room.id);if(error)notify(error.message);else{notify("Room closed.");await c3LoadRooms();}});row.append(close);}
  host.append(row);
 });
 if(c3ActiveRoom&&!joined.has(c3ActiveRoom.id)){c3ActiveRoom=null;$("c3-room-active").hidden=true;}
}
async function c3OpenRoom(room){
 c3ActiveRoom=room;$("c3-room-active").hidden=false;$("c3-room-active-title").textContent=room.title+" · Study room";
 $("c3-room-close").hidden=room.host_id!==currentUser.id;
 await c3LoadRoomMessages();
}
async function c3LoadRoomMessages(){
 const host=$("c3-room-messages");host.replaceChildren();
 if(!c3ActiveRoom)return;
 const {data,error}=await db.from("study_live_room_messages").select("id,sender_id,body,created_at").eq("room_id",c3ActiveRoom.id).order("created_at",{ascending:true}).limit(80);
 if(error){host.append(el("p","item-meta","Room messages unavailable: "+error.message));return;}
 const profiles=await c3Profiles((data||[]).map(x=>x.sender_id)),byId=new Map(profiles.map(p=>[p.user_id,p]));
 if(!data?.length)host.append(el("p","empty-state","Say hello and share what you are revising."));
 (data||[]).forEach(m=>{const row=el("div","community-message"+(m.sender_id===currentUser.id?" mine":""));row.append(el("div","item-meta",(m.sender_id===currentUser.id?"You":byId.get(m.sender_id)?.display_name||"Student")+" · "+new Date(m.created_at).toLocaleTimeString()),el("div","community-message-body",m.body));const report=el("button","icon-button","Report");report.addEventListener("click",()=>c3Report("message",m.id));row.append(report);host.append(row);});
 host.scrollTop=host.scrollHeight;
}

async function loadProfileGallery(){
 const host=$("profile-gallery-grid");if(!host||!currentUser)return;
 host.replaceChildren(el("p","empty-state","Loading profile pictures…"));
 try{
  const accepted=(c3FriendRows||[]).filter(x=>x.status==="accepted").map(x=>x.requester_id===currentUser.id?x.recipient_id:x.requester_id);
  const profiles=await c3Profiles([currentUser.id,...accepted]);
  host.replaceChildren();
  if(!profiles.length){host.append(el("p","empty-state","No profiles are available yet."));return;}
  profiles.sort((a,b)=>a.user_id===currentUser.id?-1:b.user_id===currentUser.id?1:(a.display_name||a.username||"").localeCompare(b.display_name||b.username||""));
  profiles.forEach(p=>{
   const card=el("article","profile-gallery-card"),avatar=el("div","profile-gallery-avatar");
   if(p.avatar_url){const img=el("img","");img.src=p.avatar_url;img.alt=(p.display_name||p.username||"Student")+" profile picture";img.loading="lazy";avatar.append(img);}
   else avatar.append(el("span","profile-gallery-initial",(p.display_name||p.username||"S").trim().charAt(0).toUpperCase()));
   const name=el("strong","profile-gallery-name",p.display_name||p.username||"StudyHub student");
   const user=el("span","profile-gallery-username","@"+(p.username||"student"));
   const level=el("span","profile-gallery-level",p.class_level||"StudyHub member");
   card.append(avatar,name,user,level);if(p.user_id===currentUser.id)card.append(el("span","profile-gallery-you","Your profile"));host.append(card);
  });
 }catch(err){host.replaceChildren(el("p","empty-state","Could not load pictures: "+(err.message||"Please try again.")));}
}
$("profile-gallery-refresh")?.addEventListener("click",()=>loadProfileGallery());

async function c3LoadAll(){
 if(!currentUser)return;
 await Promise.all([c3LoadProfile(),c3LoadFriends(),c3LoadPublicChat(),c3LoadNotifications(),c3LoadRooms()]);
 await loadProfileGallery();
 await c3LoadDirectMessages();
 c3StartRealtime();
}
function c3StartRealtime(){
 if(c3RealtimeUser===currentUser.id&&c3Channels.length)return;
 c3Channels.forEach(ch=>db.removeChannel(ch));c3Channels=[];
 c3RealtimeUser=currentUser.id;
 const channel=db.channel("studyhub-community-"+currentUser.id)
  .on("postgres_changes",{event:"INSERT",schema:"public",table:"study_community_chat_messages"},()=>c3LoadPublicChat().catch(e=>c3Status("c3-public-chat-status","Refresh needed")))
  .on("postgres_changes",{event:"*",schema:"public",table:"study_friend_requests"},()=>{c3LoadFriends().catch(e=>notify(e.message));c3LoadNotifications().catch(()=>{});})
  .on("postgres_changes",{event:"*",schema:"public",table:"study_direct_messages"},()=>{if($("c3-dm-friend").value)c3LoadDirectMessages();c3LoadNotifications().catch(()=>{});})
  .on("postgres_changes",{event:"*",schema:"public",table:"study_community_notifications",filter:"user_id=eq."+currentUser.id},()=>c3LoadNotifications().catch(()=>{}))
  .on("postgres_changes",{event:"*",schema:"public",table:"study_group_posts"},()=>{loadGroups().catch(e=>notify(e.message));if(activeStudyGroup){const feed=$("study-group-chat-messages");if(feed)loadGroupChatMessages(activeStudyGroup.id,feed).catch(()=>{});}c3LoadNotifications().catch(()=>{});})
  .on("postgres_changes",{event:"*",schema:"public",table:"study_live_room_messages"},()=>{if(c3ActiveRoom)c3LoadRoomMessages();c3LoadNotifications().catch(()=>{});})
  .subscribe(status=>{c3Status("c3-live-status",status==="SUBSCRIBED"?"Live community updates connected.":"Live updates: "+status+". You can still refresh or reopen the page.");});
 c3Channels.push(channel);
}
$("c3-profile-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const username=$("c3-username").value.trim().toLowerCase(),display_name=$("c3-display-name").value.trim(),bio=$("c3-bio").value.trim();
 if(!/^[a-z0-9_]{3,20}$/.test(username)){notify("Username must be 3–20 lowercase letters, numbers or underscores.");return;}
 if(!display_name){notify("Enter a display name.");return;}
 const {error}=await db.from("study_profiles").upsert({user_id:currentUser.id,username,display_name,bio,class_level:$("c3-class").value.trim(),updated_at:new Date().toISOString()},{onConflict:"user_id"});
 if(error){notify(error.code==="23505"?"That username is already taken. Choose another.":error.message);return;}
 notify("Student profile saved.");await c3LoadProfile();
});
$("c3-friend-form").addEventListener("submit",async e=>{
 e.preventDefault();const username=$("c3-friend-username").value.trim().toLowerCase();
 if(username.length<3){notify("Enter a valid username.");return;}
 const {data:person,error}=await db.from("study_profiles").select("user_id,username,display_name").eq("username",username).maybeSingle();
 if(error){notify(error.message);return;}if(!person){notify("No student profile found for that username.");return;}
 if(person.user_id===currentUser.id){notify("You cannot add yourself.");return;}
 const {data:existing}=await db.from("study_friend_requests").select("id,status,requester_id,recipient_id").or("and(requester_id.eq."+currentUser.id+",recipient_id.eq."+person.user_id+"),and(requester_id.eq."+person.user_id+",recipient_id.eq."+currentUser.id+")").limit(1);
 if(existing?.some(x=>x.status==="accepted")){notify("You are already friends.");return;}
 if(existing?.some(x=>x.status==="pending")){notify("A friend request is already pending.");return;}
 if(existing?.some(x=>x.status==="declined")){notify("This request was previously declined. Try another student.");return;}
 const {error:insertError}=await db.from("study_friend_requests").insert({requester_id:currentUser.id,recipient_id:person.user_id});
 if(insertError){notify(insertError.message);return;}
 e.target.reset();notify("Friend request sent to @"+person.username+".");await c3LoadFriends();
});


$("c3-enter-community").addEventListener("click",()=>{
 $("c3-community-chat-screen").hidden=false;
 document.querySelectorAll(".community-lobby-extra,.community-lobby-card").forEach(node=>node.hidden=true);
 window.scrollTo({top:0,behavior:"smooth"});
 $("c3-public-chat-text").focus({preventScroll:true});
});
$("c3-community-back").addEventListener("click",()=>{
 $("c3-community-chat-screen").hidden=true;
 document.querySelectorAll(".community-lobby-extra,.community-lobby-card").forEach(node=>node.hidden=false);
 window.scrollTo({top:0,behavior:"smooth"});
});

$("c3-public-chat-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const body=$("c3-public-chat-text").value.trim();
 if(!body)return;
 const {data:profile,error:profileError}=await db.from("study_profiles").select("user_id").eq("user_id",currentUser.id).maybeSingle();
 if(profileError){notify(profileError.message);return;}
 if(!profile){notify("Create your student username in Student profile before posting.");$("c3-profile-form").scrollIntoView({behavior:"smooth",block:"center"});return;}
 const button=e.currentTarget.querySelector('button[type="submit"]');
 button.disabled=true;
 const {error}=await db.from("study_community_chat_messages").insert({user_id:currentUser.id,body});
 button.disabled=false;
 if(error){notify(error.message);return;}
 $("c3-public-chat-text").value="";
 await c3LoadPublicChat();
});

$("c3-dm-friend").addEventListener("change",()=>c3LoadDirectMessages());
$("c3-dm-form").addEventListener("submit",async e=>{
 e.preventDefault();const recipient_id=$("c3-dm-friend").value,body=$("c3-dm-text").value.trim();
 if(!recipient_id){notify("Choose an accepted friend first.");return;}if(!body)return;
 const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 const {error}=await db.from("study_direct_messages").insert({sender_id:currentUser.id,recipient_id,body});
 button.disabled=false;if(error){notify(error.message);return;}
 $("c3-dm-text").value="";await c3LoadDirectMessages();
});
$("c3-room-form").addEventListener("submit",async e=>{
 e.preventDefault();const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 const {data,error}=await db.from("study_live_rooms").insert({host_id:currentUser.id,title:$("c3-room-title").value.trim(),subject:$("c3-room-subject").value.trim(),description:$("c3-room-description").value.trim(),starts_at:$("c3-room-start").value?new Date($("c3-room-start").value).toISOString():null}).select("id,host_id,title,subject,description,starts_at,status,created_at").single();
 if(error){button.disabled=false;notify(error.message);return;}
 const joined=await db.from("study_live_room_members").insert({room_id:data.id,user_id:currentUser.id});
 button.disabled=false;if(joined.error){notify("Room created, but could not join it: "+joined.error.message);return;}
 e.target.reset();await c3OpenRoom(data);await c3LoadRooms();notify("Study room created.");
});
$("c3-room-message-form").addEventListener("submit",async e=>{
 e.preventDefault();if(!c3ActiveRoom)return;const body=$("c3-room-message").value.trim();if(!body)return;
 const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;
 const {error}=await db.from("study_live_room_messages").insert({room_id:c3ActiveRoom.id,sender_id:currentUser.id,body});
 button.disabled=false;if(error){notify(error.message);return;}
 $("c3-room-message").value="";await c3LoadRoomMessages();
});
$("c3-room-leave").addEventListener("click",async()=>{
 if(!c3ActiveRoom)return;const {error}=await db.from("study_live_room_members").delete().eq("room_id",c3ActiveRoom.id).eq("user_id",currentUser.id);
 if(error){notify(error.message);return;}c3ActiveRoom=null;$("c3-room-active").hidden=true;await c3LoadRooms();
});
$("c3-room-close").addEventListener("click",async()=>{
 if(!c3ActiveRoom||c3ActiveRoom.host_id!==currentUser.id)return;
 const {error}=await db.from("study_live_rooms").update({status:"closed"}).eq("id",c3ActiveRoom.id);
 if(error){notify(error.message);return;}c3ActiveRoom=null;$("c3-room-active").hidden=true;await c3LoadRooms();notify("Study room closed.");
});
$("c3-report-form").addEventListener("submit",async e=>{
 e.preventDefault();const raw=$("c3-report-id").value.trim();
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(raw)){notify("Enter a valid content ID. Use a Report button when available.");return;}
 const {error}=await db.from("study_community_reports").insert({reporter_id:currentUser.id,target_type:$("c3-report-type").value,target_id:raw,reason:$("c3-report-reason").value,details:$("c3-report-details").value.trim()});
 if(error){notify(error.message);return;}e.target.reset();c3Status("c3-report-status","Report submitted privately. Thank you.");notify("Report submitted.");
});
$("c3-ai-form").addEventListener("submit",e=>{
 e.preventDefault();const topic=$("c3-ai-topic").value.trim(),mode=$("c3-ai-mode").value;
 const tasks={explain:"Explain the topic in simple steps, define key terms, give one everyday example, and check my understanding with one short question.",quiz:"Create a 5-question practice quiz on this topic. Ask one question at a time, wait for my answer, then explain the solution.",revision:"Create a realistic 3-day revision plan with short study blocks, practice questions and breaks. Do not assume I can study all day.",examples:"Give three worked examples from easy to challenging. Show each step and explain why it is used.",malayalam:"Explain this topic in simple Malayalam, keeping important scientific and mathematical terms in English where useful."};
 const prompt="You are a safe, encouraging school study assistant. Help me learn rather than just copy answers. Topic: "+topic+". Task: "+tasks[mode]+" Use accurate age-appropriate explanations and ask me to try a step myself.";
 const box=el("div","item"),text=el("p","item-meta",prompt),copy=el("button","button button-primary","Copy study prompt");
 copy.addEventListener("click",()=>navigator.clipboard?.writeText(prompt).then(()=>notify("Study prompt copied.")).catch(()=>notify("Copy is unavailable in this browser.")));
 box.append(text,copy);$("c3-ai-output").replaceChildren(box);
});
const c3PreviousRefresh=refreshAll;
refreshAll=async function(){
 await c3PreviousRefresh();
 try{await c3LoadAll();}catch(err){c3Status("c3-live-status","Community could not load: "+(err.message||"Try refreshing."));}
};


// Profile button: compact account drawer with separate Profile, Friends and Pictures tabs.
(function initProfileDrawer(){
 const button=$("profile-btn"),overlay=$("profile-overlay"),content=$("profile-drawer-content");
 if(!button||!overlay||!content)return;
 const profileSection=$("c3-profile-form")?.closest(".community-section");
 const friendsSection=$("c3-friend-form")?.closest(".community-section");
 const gallerySection=$("profile-gallery-grid")?.closest("section.panel");
 const sections=[profileSection,friendsSection,gallerySection];
 const names=["Profile","Friends","Pictures"];
 const panes=sections.map((section,index)=>{
  const pane=document.createElement("div");pane.className="profile-drawer-pane";pane.dataset.profilePane=String(index);
  if(section)pane.append(section);
  content.append(pane);return pane;
 });
 const tabs=document.createElement("nav");tabs.className="profile-drawer-tabs";tabs.setAttribute("aria-label","Profile pages");
 names.forEach((name,index)=>{
  const tab=document.createElement("button");tab.type="button";tab.className="profile-drawer-tab";tab.textContent=name;tab.setAttribute("aria-selected",String(index===0));
  tab.addEventListener("click",()=>select(index));tabs.append(tab);
 });
 content.prepend(tabs);
 function select(index){
  panes.forEach((pane,i)=>pane.hidden=i!==index);
  [...tabs.children].forEach((tab,i)=>{tab.classList.toggle("active",i===index);tab.setAttribute("aria-selected",String(i===index));});
  if(index===2)loadProfileGallery().catch(()=>{});
 }
 function updateTitle(){
  const username=$("c3-username")?.value?.trim();
  $("profile-drawer-username").textContent=username?"@"+username:"Set your username below";
  const avatar=$("c3-avatar-preview")?.src;
  const icon=$("profile-btn")?.querySelector(".profile-button-label");
  if(icon&&avatar){let img=$("profile-btn-photo");if(!img){img=document.createElement("img");img.id="profile-btn-photo";img.alt="";img.className="profile-button-photo";button.prepend(img);}img.src=avatar;}
 }
 function open(){
  select(0);updateTitle();overlay.classList.remove("hidden");overlay.setAttribute("aria-hidden","false");
  document.body.classList.add("profile-drawer-open");
  if(currentUser)c3LoadAll().then(updateTitle).catch(err=>notify("Profile could not load: "+err.message));
 }
 function close(){
  overlay.classList.add("hidden");overlay.setAttribute("aria-hidden","true");
  document.body.classList.remove("profile-drawer-open");
 }
 button.addEventListener("click",open);
 $("profile-drawer-close").addEventListener("click",close);
 overlay.addEventListener("click",e=>{if(e.target===overlay)close();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!overlay.classList.contains("hidden"))close();});
 $("c3-profile-form")?.addEventListener("submit",()=>setTimeout(updateTitle,600));
 $("c3-avatar-file")?.addEventListener("change",()=>setTimeout(updateTitle,300));
 select(0);
})();


// StudyHub Plus preview: real study-planning utility; no payment collection.
(()=>{
 const button=$("plus-btn"),overlay=$("plus-overlay"),close=$("plus-close");
 if(!button||!overlay||!close)return;
 const shut=()=>{overlay.classList.add("hidden");overlay.setAttribute("aria-hidden","true");};
 button.addEventListener("click",()=>{overlay.classList.remove("hidden");overlay.setAttribute("aria-hidden","false");});
 close.addEventListener("click",shut);
 overlay.addEventListener("click",e=>{if(e.target===overlay)shut();});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!overlay.classList.contains("hidden"))shut();});
 $("plus-plan-form").addEventListener("submit",e=>{
  e.preventDefault();
  const subjects=$("plus-subjects").value.split(",").map(x=>x.trim()).filter(Boolean).slice(0,12);
  const days=Number($("plus-days").value),minutes=Number($("plus-minutes").value),host=$("plus-plan-result");
  host.replaceChildren();
  if(!subjects.length){host.textContent="Enter at least one subject.";return;}
  const names=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const heading=el("h3","","Your weekly revision plan");
  const list=el("div","plus-plan-list");
  for(let i=0;i<days;i++){
   const row=el("div","plus-plan-row");
   const subject=subjects[i%subjects.length],other=subjects[(i+1)%subjects.length];
   row.append(el("strong","",names[i]),el("span","",minutes+" min · "+subject+(subjects.length>1?" + "+other:"")));
   list.append(row);
  }
  host.append(heading,list,el("p","plus-footer-note","Tip: take a short break between study blocks and adjust this plan to your school timetable."));
 });
 document.querySelectorAll("[data-plus-open]").forEach(btn=>btn.addEventListener("click",()=>{
  const kind=btn.dataset.plusOpen;shut();
  if(kind==="ai"){
   const opened=window.studyHubOpenPanelByTitle?.(t=>/AI learning studio|AI personal tutor/i.test(t));
   if(!opened)notify("AI learning tools could not be found. Please refresh and try again.");
  }
  if(kind==="exam"){
   const opened=window.studyHubOpenPanelByTitle?.(t=>/Mock exams|Exam hall mode/i.test(t));
   if(!opened)notify("Exam practice could not be found. Please refresh and try again.");
  }
  if(kind==="progress"){
   const opened=window.studyHubOpenPanelByTitle?.(t=>/Study streak & weekly report|Badges & progress/i.test(t));
   if(!opened)notify("Progress insights could not be found. Please refresh and try again.");
  }
 }));
})();
