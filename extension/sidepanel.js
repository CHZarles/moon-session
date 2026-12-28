// NotebookLM-style: tabs are sources, chat answers grounded in selected
// sources with citations, notes pane generates summary/FAQ/timeline/actions.
let sessions = [], collected = [], selected = new Set(), catFilter = "全部", history = [];
const $ = (id) => document.getElementById(id);
const demo = [
  {id:"1",title:"2026 MoonBit 黑客松项目申报",url:"https://example.com/form",summary:"报名表，截止 2026-12-31，表单未提交",intentLabel:"报名/申报",verdict:"keep",verdictReason:"表单未提交",state:"active",deadline:"2026-12-31"},
  {id:"2",title:"MoonBit 语言文档",url:"https://example.com/docs",summary:"语言文档，超过 3 天未访问",intentLabel:"资料",verdict:"close",verdictReason:"超过 3 天未访问且无截止日期",state:"closable",deadline:""},
];
async function load() {
  try {
    const r = await chrome.runtime.sendMessage({type:"list"});
    sessions = (r.sessions||[]).filter(s=>!s.archived); collected = r.collected||[];
  } catch { sessions = demo; }
  if (!selected.size) sessions.forEach(s=>selected.add(s.id));
  renderSources();
  $("count").textContent = sessions.length + " 个来源 · 已选 " + selected.size;
}
function categories() {
  const by = {};
  sessions.forEach(s=>{ const k=s.intentLabel||"其他"; (by[k]=by[k]||[]).push(s); });
  return Object.entries(by).sort((a,b)=>b[1].length-a[1].length);
}
function renderSources() {
  const q = $("search").value.trim();
  const cats = categories();
  $("cats").innerHTML = ["全部",...cats.map(([k])=>k)].map(k=>{
    const n = k==="全部" ? sessions.length : cats.find(c=>c[0]===k)[1].length;
    const closable = (k==="全部"?sessions:cats.find(c=>c[0]===k)[1]).filter(s=>s.verdict==="close").length;
    return `<button data-cat="${k}" class="${catFilter===k?"on":""}">${k} ${n}${closable?` · 可关${closable}`:""}</button>`;
  }).join("");
  document.querySelectorAll("#cats button").forEach(b=>b.onclick=()=>{catFilter=b.dataset.cat;renderSources()});
  const groups = cats.filter(([k])=>catFilter==="全部"||k===catFilter);
  $("list").innerHTML = groups.map(([k,list])=>{
    const items=list.filter(s=>!q||s.title.includes(q));
    if(!items.length) return "";
    const closable=items.filter(s=>s.verdict==="close").length;
    return `<div class="group-head"><strong>${k}</strong><span>${items.length} 个${closable?` · 可关 ${closable}`:""}</span>`+
      (closable?`<button data-clean-cat="${k}">清理本类</button>`:"")+`</div>`+
      items.map(s=>`
    <label class="source"><input type="checkbox" data-id="${s.id}" ${selected.has(s.id)?"checked":""}>
    <span class="src-main" data-focus="${s.id}" title="点击打开网页"><b><span class="dot ${s.state}"></span>${s.title}</b>
    <small>${s.deadline?"截止 "+s.deadline+" · ":""}${s.verdictReason||""}</small></span></label>`).join("");
  }).join("") || "<p>还没有来源，打开几个网页试试。</p>";
  document.querySelectorAll("#list input").forEach(c=>c.onchange=()=>{
    c.checked ? selected.add(c.dataset.id) : selected.delete(c.dataset.id);
    $("count").textContent = sessions.length + " 个来源 · 已选 " + selected.size;
  });
  document.querySelectorAll("[data-focus]").forEach(el=>el.onclick=async(e)=>{
    e.preventDefault();
    const s=sessions.find(x=>x.id===el.dataset.focus);
    // Show the webpage inside this one page, chat stays on the side.
    const frame=document.getElementById("frame");
    if (frame) {
      frame.src=s.url; frame.hidden=false;
      document.getElementById("frame-empty").hidden=true;
      document.getElementById("web-title").textContent=s.title;
      document.getElementById("web-open").onclick=async()=>{
        try{ await chrome.runtime.sendMessage({type:"focus",id:s.id}); }
        catch{ window.open(s.url,"_blank"); }
      };
      say(`正在看「${s.title}」。问我这个页面，或者让我总结、清理都可以。`);
    } else {
      try{ await chrome.runtime.sendMessage({type:"focus",id:s.id}); }
      catch{ window.open(s.url,"_blank"); }
    }
  });
  document.querySelectorAll("[data-clean-cat]").forEach(b=>b.onclick=async()=>{
    const list=sessions.filter(s=>s.intentLabel===b.dataset.cleanCat && s.verdict==="close");
    for(const s of list){ try{ await chrome.runtime.sendMessage({type:"close",id:s.id}); }catch{} }
    load();
  });
}
function sel() { return sessions.filter(s=>selected.has(s.id)); }
function say(text, me=false) {
  const d=document.createElement("div"); d.className="msg "+(me?"me":"agent"); d.innerHTML=text;
  $("chat").appendChild(d); $("chat").scrollTop=$("chat").scrollHeight; return d;
}
function cite(list) { return list.map((s,i)=>` <span class="cite">[${i+1}]</span>`).join(""); }
async function answer(q) {
  const src = sel();
  if (/清理|关掉.*可以|帮我关/.test(q)) {
    const closable = src.filter(s=>s.verdict==="close");
    if (!closable.length) return say("选中的来源里没有可安全关闭的。表单未提交、有截止日期的我都不会动。");
    const byCat={}; closable.forEach(s=>{(byCat[s.intentLabel]=byCat[s.intentLabel]||[]).push(s)});
    say(`智能清理计划：共可关 ${closable.length} 个，按分类：\n`+
        Object.entries(byCat).map(([k,v])=>`【${k}】${v.length} 个`).join("\n")+
        `\n\n保留 ${src.length-closable.length} 个（表单未提交/有截止/进行中）。关之前先存摘要到收集箱。`);
    for (const s of closable) { try{ await chrome.runtime.sendMessage({type:"close",id:s.id}); }catch{} }
    say("关完了，摘要都在收集箱里，之后能搜回来。"); load(); return;
  }
  if (/哪些.*关|可以关/.test(q)) {
    const c=src.filter(s=>s.verdict==="close"), k=src.filter(s=>s.verdict!=="close");
    return say(`可关 ${c.length} 个：\n`+c.slice(0,10).map(s=>"· "+s.title+"（"+s.verdictReason+"）").join("\n")+
      `\n\n别关 ${k.length} 个，原因主要是表单未提交或有截止日期。`);
  }
  if (/总结|概括|讲什么|干什么/.test(q)) {
    const by={}; src.forEach(s=>{by[s.intentLabel]=(by[s.intentLabel]||0)+1});
    return say(`你选了 ${src.length} 个来源，主要是：`+
      Object.entries(by).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${v} 个`).join("、")+"。\n\n"+
      src.slice(0,8).map((s,i)=>`${s.summary||s.title} <span class="cite">[${i+1}]</span>`).join("\n"));
  }
  if (/关系|关联/.test(q)) {
    const by={}; src.forEach(s=>{(by[s.intentLabel]=by[s.intentLabel]||[]).push(s.title)});
    return say("按意图分组看，它们是这样关联的：\n\n"+
      Object.entries(by).map(([k,v])=>`【${k}】${v.length} 个\n`+v.slice(0,5).map(t=>"· "+t).join("\n")).join("\n\n"));
  }
  // Real chatbot via bridge -> local LLM, grounded in selected sources.
  const typing = say("思考中…");
  try {
    const r = await fetch("http://127.0.0.1:8795/chat", {method:"POST",
      headers:{"content-type":"application/json"},
      body: JSON.stringify({message:q, history, sources:src})});
    const j = await r.json();
    if (j.text) {
      typing.innerHTML = j.text.replace(/\[(\d+)\]/g,'<span class="cite">[$1]</span>');
      history.push({role:"user",content:q},{role:"assistant",content:j.text});
      $("chat").scrollTop=$("chat").scrollHeight; return;
    }
    typing.remove();
  } catch { typing.remove(); }
  // fallback: search-like question
  const hits = src.filter(s=>(s.title+s.summary).split("").some(ch=>q.includes(ch)) &&
    q.replace(/[？?，。\s]/g,"").split("").filter(ch=>(s.title+s.summary).includes(ch)).length>=2);
  if (hits.length) return say("在选中的来源里找到相关的：\n"+
    hits.slice(0,8).map((s,i)=>`· ${s.title} — ${s.summary||""} <span class="cite">[${i+1}]</span>`).join("\n"));
  say(`我看了选中的 ${src.length} 个来源，没找到直接相关的。你可以换个说法，或者先在「来源」里勾选更多页面再问。`);
}
function note(kind) {
  const src=sel(); let text="";
  if (kind==="summary") text="📋 摘要\n\n"+src.slice(0,12).map(s=>"· "+(s.summary||s.title)).join("\n");
  if (kind==="faq") text="❓ FAQ\n\n"+src.slice(0,6).map(s=>`问：${s.title} 是干什么的？\n答：${s.summary||s.intentLabel}`).join("\n\n");
  if (kind==="timeline") text="🕐 时间线（按截止日期）\n\n"+
    (src.filter(s=>s.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline))
      .map(s=>s.deadline+" · "+s.title).join("\n")||"选中的来源没有截止日期。");
  if (kind==="actions") text="✅ 待办\n\n"+
    (src.filter(s=>s.verdict!=="close").slice(0,12).map(s=>"☐ "+s.title+(s.deadline?"（截止 "+s.deadline+"）":"")).join("\n")||"没有待办。");
  const d=document.createElement("div"); d.className="note"; d.textContent=text;
  $("notes").prepend(d);
}
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.classList.toggle("on",x===b));
  ["sources","chat","notes"].forEach(t=>$("pane-"+t).hidden = t!==b.dataset.t);
});
$("search").oninput=renderSources;
$("sel-all").onclick=()=>{sessions.forEach(s=>selected.add(s.id));load()};
$("sel-none").onclick=()=>{selected.clear();load()};
$("btn-clean").onclick=()=>{say("帮我清理可以关的",true);answer("帮我清理可以关的")};
document.querySelectorAll("#quick button").forEach(b=>b.onclick=()=>{say(b.dataset.q,true);answer(b.dataset.q)});
document.querySelectorAll("[data-note]").forEach(b=>b.onclick=()=>note(b.dataset.note));
$("send").onclick=()=>{const v=$("input").value.trim();if(!v)return;$("input").value="";say(v,true);answer(v)};
$("input").onkeydown=(e)=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("send").click()}};
load().then(()=>say("你好，我是你的浏览器 agent。你打开的每个标签都是一个来源，在「来源」里勾选，问我问题我会基于它们回答并标注出处。\n\n先试试：哪些可以关？"));
