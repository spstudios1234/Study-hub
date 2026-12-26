/* StudyHub — browser client. Only the public publishable key belongs here. */
const SUPABASE_URL = "https://lmflzhnditioisnuqksj.supabase.co";
const SUPABASE_KEY = "sb_publishable_s1gncrvwJ2kJ_n9HCUqEnQ_M2-C7c_E";
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const $ = (id) => document.getElementById(id);
let isSignUp = false;
let currentUser = null;
let tasks = [];
let notes = [];
let sessions = [];
let toastTimer;

function notify(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function setMessage(message, error = false) {
  $("auth-message").textContent = message;
  $("auth-message").classList.toggle("error", error);
}
function showAuth() {
  $("auth-view").classList.remove("hidden");
  $("app-view").classList.add("hidden");
  $("logout-btn").classList.add("hidden");
  $("user-email").textContent = "";
}
function showApp() {
  $("auth-view").classList.add("hidden");
  $("app-view").classList.remove("hidden");
  $("logout-btn").classList.remove("hidden");
  $("user-email").textContent = currentUser?.email || "";
  $("today-label").textContent = new Intl.DateTimeFormat(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());
}
function renderTasks() {
  $("open-count").textContent = tasks.filter(t => !t.completed).length;
  $("done-count").textContent = tasks.filter(t => t.completed).length;
  const host = $("task-list");
  host.replaceChildren();
  if (!tasks.length) { host.innerHTML = '<p class="empty-state">No tasks yet. Add your first task above.</p>'; return; }
  tasks.forEach(task => {
    const row = document.createElement("div");
    row.className = "item" + (task.completed ? " done" : "");
    const check = document.createElement("input"); check.type="checkbox"; check.className="check-button"; check.checked=task.completed; check.setAttribute("aria-label","Mark task complete");
    check.addEventListener("change", () => updateTask(task.id,{completed:check.checked}));
    const main = document.createElement("div"); main.className="item-main";
    const title = document.createElement("div"); title.className="item-title"; title.textContent=task.title;
    const priority = document.createElement("span"); priority.className="priority "+task.priority; priority.textContent=task.priority;
    title.append(priority);
    const meta = document.createElement("div"); meta.className="item-meta"; meta.textContent=[task.subject,task.due_date ? "Due "+new Date(task.due_date+"T00:00:00").toLocaleDateString() : ""].filter(Boolean).join(" • ") || "No subject or due date";
    main.append(title,meta);
    const actions = document.createElement("div"); actions.className="item-actions";
    const del = document.createElement("button"); del.className="icon-button"; del.textContent="Delete"; del.addEventListener("click",()=>deleteItem("study_tasks",task.id,loadTasks));
    actions.append(del); row.append(check,main,actions); host.append(row);
  });
}
function renderNotes() {
  $("note-count").textContent=notes.length;
  const host=$("note-list"); host.replaceChildren();
  if(!notes.length){host.innerHTML='<p class="empty-state">No notes saved yet.</p>';return;}
  notes.forEach(note=>{
    const row=document.createElement("div");row.className="item";
    const main=document.createElement("div");main.className="item-main";
    const title=document.createElement("div");title.className="item-title";title.textContent=note.title;
    const body=document.createElement("div");body.className="item-meta";body.textContent=note.content || "Empty note";
    main.append(title,body);
    const del=document.createElement("button");del.className="icon-button";del.textContent="Delete";del.addEventListener("click",()=>deleteItem("study_notes",note.id,loadNotes));
    row.append(main,del);host.append(row);
  });
}
function renderSessions() {
  const host=$("session-list");host.replaceChildren();
  if(!sessions.length){host.innerHTML='<p class="empty-state">No study sessions planned yet.</p>';return;}
  sessions.forEach(session=>{
    const row=document.createElement("div");row.className="item";
    const main=document.createElement("div");main.className="item-main";
    const title=document.createElement("div");title.className="item-title";title.textContent=session.subject;
    const start=new Date(session.starts_at),end=new Date(session.ends_at);
    const meta=document.createElement("div");meta.className="item-meta";meta.textContent=start.toLocaleString([], {weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})+" – "+end.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
    main.append(title,meta);
    const del=document.createElement("button");del.className="icon-button";del.textContent="Delete";del.addEventListener("click",()=>deleteItem("study_sessions",session.id,loadSessions));
    row.append(main,del);host.append(row);
  });
}
async function loadTasks(){const {data,error}=await db.from("study_tasks").select("*").order("created_at",{ascending:false});if(error)throw error;tasks=data||[];renderTasks();}
async function loadNotes(){const {data,error}=await db.from("study_notes").select("*").order("created_at",{ascending:false});if(error)throw error;notes=data||[];renderNotes();}
async function loadSessions(){const {data,error}=await db.from("study_sessions").select("*").order("starts_at",{ascending:true});if(error)throw error;sessions=data||[];renderSessions();}
async function refreshAll(){try{await Promise.all([loadTasks(),loadNotes(),loadSessions()]);}catch(e){notify("Could not load your data: "+e.message);}}
async function updateTask(id,changes){const {error}=await db.from("study_tasks").update(changes).eq("id",id);if(error){notify(error.message);return;}await loadTasks();}
async function deleteItem(table,id,reload){if(!confirm("Delete this item?"))return;const {error}=await db.from(table).delete().eq("id",id);if(error){notify(error.message);return;}await reload();notify("Deleted.");}

$("switch-auth").addEventListener("click",()=>{
  isSignUp=!isSignUp;
  $("auth-title").textContent=isSignUp?"Create account":"Sign in";
  $("auth-subtitle").textContent=isSignUp?"Create your private study space.":"Continue where you left off.";
  $("auth-submit").textContent=isSignUp?"Create account":"Sign in";
  $("switch-copy").textContent=isSignUp?"Already have an account?":"New to StudyHub?";
  $("switch-auth").textContent=isSignUp?"Sign in":"Create account";
  $("password").autocomplete=isSignUp?"new-password":"current-password";
  setMessage("");
});
$("auth-form").addEventListener("submit",async e=>{
  e.preventDefault();const button=$("auth-submit");button.disabled=true;setMessage("Please wait…");
  const email=$("email").value.trim(),password=$("password").value;
  try{
    if(isSignUp){
      const {data,error}=await db.auth.signUp({email,password});
      if(error)throw error;
      if(data.session){currentUser=data.user;showApp();await refreshAll();}
      else setMessage("Account created. Check your email for the confirmation link, then return here to sign in.");
    }else{
      const {data,error}=await db.auth.signInWithPassword({email,password});
      if(error)throw error;currentUser=data.user;showApp();setMessage("");await refreshAll();
    }
  }catch(error){setMessage(error.message||"Something went wrong.",true);}
  finally{button.disabled=false;}
});
$("logout-btn").addEventListener("click",async()=>{const {error}=await db.auth.signOut();if(error){notify(error.message);return;}currentUser=null;showAuth();notify("You are signed out.");});
$("task-form").addEventListener("submit",async e=>{
  e.preventDefault();const title=$("task-title").value.trim();if(!title)return;
  const payload={user_id:currentUser.id,title,subject:$("task-subject").value.trim(),due_date:$("task-due").value||null,priority:$("task-priority").value};
  const {error}=await db.from("study_tasks").insert(payload);if(error){notify(error.message);return;}
  e.target.reset();await loadTasks();notify("Task added.");
});
$("note-form").addEventListener("submit",async e=>{
  e.preventDefault();const title=$("note-title").value.trim();if(!title)return;
  const {error}=await db.from("study_notes").insert({user_id:currentUser.id,title,content:$("note-content").value.trim()});if(error){notify(error.message);return;}
  e.target.reset();await loadNotes();notify("Note saved.");
});
$("session-form").addEventListener("submit",async e=>{
  e.preventDefault();const start=$("session-start").value,end=$("session-end").value;
  if(!start||!end||new Date(end)<=new Date(start)){notify("Choose an end time after the start time.");return;}
  const {error}=await db.from("study_sessions").insert({user_id:currentUser.id,subject:$("session-subject").value.trim(),starts_at:new Date(start).toISOString(),ends_at:new Date(end).toISOString()});
  if(error){notify(error.message);return;}e.target.reset();await loadSessions();notify("Study session added.");
});


$("dictionary-form").addEventListener("submit",async e=>{
  e.preventDefault();
  const word=$("dictionary-word").value.trim();
  const host=$("dictionary-result");
  host.replaceChildren();
  const loading=document.createElement("p");loading.className="empty-state";loading.textContent="Looking up "+word+"…";host.append(loading);
  try{
    const response=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(word));
    const data=await response.json();
    if(!response.ok||!Array.isArray(data)||!data.length)throw new Error(data.message||"No definition found. Try another English word.");
    host.replaceChildren();
    const entry=data[0];
    const title=document.createElement("div");title.className="dictionary-word-title";title.textContent=entry.word||word;host.append(title);
    const phonetic=document.createElement("div");phonetic.className="dictionary-phonetic";phonetic.textContent=entry.phonetic||"";host.append(phonetic);
    (entry.meanings||[]).slice(0,4).forEach(meaning=>{
      const section=document.createElement("div");section.className="dictionary-meaning";
      const part=document.createElement("strong");part.textContent=meaning.partOfSpeech||"Meaning";section.append(part);
      (meaning.definitions||[]).slice(0,3).forEach(def=>{
        const p=document.createElement("p");p.textContent=def.definition||"";section.append(p);
        if(def.example){const ex=document.createElement("p");ex.className="dictionary-example";ex.textContent="Example: "+def.example;section.append(ex);}
      });
      host.append(section);
    });
  }catch(error){
    host.replaceChildren();
    const message=document.createElement("p");message.className="empty-state";message.textContent=error.message||"Dictionary lookup failed. Check your internet connection.";host.append(message);
  }
});

db.auth.onAuthStateChange((_event,session)=>{
  currentUser=session?.user||null;
  if(currentUser){showApp();refreshAll();}else showAuth();
});
async function start(){const {data:{session}}=await db.auth.getSession();if(session?.user){currentUser=session.user;showApp();await refreshAll();}else showAuth();}
start();