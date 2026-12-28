// NotebookLM-style: tabs are sources, chat answers grounded in selected
// sources with citations, notes pane generates summary/FAQ/timeline/actions.
let sessions = [], collected = [], selected = new Set();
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
function renderSources() {
  const q = $("search").value.trim();
  $("list").innerHTML = sessions.filter(s=>!q||s.title.includes(q)).map(s=>`
    <label class="source"><input type="checkbox" data-id="${s.id}" ${selected.has(s.id)?"checked":""}>
    <span><b><span class="dot ${s.state}"></span>${s.title}</b>
    <small>${s.intentLabel||""}${s.deadline?" · 截止 "+s.deadline:""} · ${s.verdictReason||""}</small></span></label>`).join("")
    || "<p>还没有来源，打开几个网页试试。</p>";
  document.querySelectorAll("#list input").forEach(c=>c.onchange=()=>{
    c.checked ? selected.add(c.dataset.id) : selected.delete(c.dataset.id);
    $("count").textContent = sessions.length + " 个来源 · 已选 " + selected.size;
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
    say(`可以关 ${closable.length} 个，关之前我会先存摘要到收集箱：\n` +
        closable.slice(0,10).map(s=>"· "+s.title).join("\n") + (closable.length>10?`\n…等共 ${closable.length} 个`:""));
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
  // search-like question: match titles/summaries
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
$("btn-clean").onclick=()=>{document.querySelector('[data-t="chat"]').click();say("帮我清理可以关的",true);answer("帮我清理可以关的")};
document.querySelectorAll("#quick button").forEach(b=>b.onclick=()=>{say(b.dataset.q,true);answer(b.dataset.q)});
document.querySelectorAll("[data-note]").forEach(b=>b.onclick=()=>note(b.dataset.note));
$("send").onclick=()=>{const v=$("input").value.trim();if(!v)return;$("input").value="";say(v,true);answer(v)};
$("input").onkeydown=(e)=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("send").click()}};
load().then(()=>say("你好，我是你的浏览器 agent。你打开的每个标签都是一个来源，在「来源」里勾选，问我问题我会基于它们回答并标注出处。\n\n先试试：哪些可以关？"));
