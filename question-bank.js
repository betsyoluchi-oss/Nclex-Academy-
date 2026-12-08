(()=>{
"use strict";
const $=id=>document.getElementById(id);
let items=[],sources={},submitted=false;
const state={shown:[]};
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n}
function field(parent,id,key){const n=el("select");n.id="bank-"+id+"-"+key;n.dataset.item=id;n.dataset.key=key;const first=el("option","","Choose…");first.value="";n.appendChild(first);n.addEventListener("change",()=>{submitted=false;$("bankResult").replaceChildren()});parent.appendChild(n);return n}
function fieldLabel(parent,input,text){const n=el("label","bank-field-label",text);n.htmlFor=input.id;if(input.parentNode===parent)parent.insertBefore(n,input);else parent.appendChild(n)}
function label(parent,input,text){const n=el("label","bank-option");n.append(input,document.createTextNode(" "+text));parent.appendChild(n)}
function render(q,index,cases,showExhibit=true){
 const card=el("article","question bank-question");card.dataset.question=q.id;
 card.appendChild(el("h3","",(index+1)+". "+(q.topic||"Practice question")));
 card.appendChild(el("p","muted",(q.format||"").replaceAll("_"," ")+" · "+(q.difficulty||"")+" · "+(q.client_needs||"")));
 const exhibit=q.case_exhibit||(q.case_id?cases[q.case_id]:null);
 if(exhibit&&showExhibit){const box=el("div","notice");box.appendChild(el("b","","Clinical case"));box.appendChild(el("p","",exhibit));card.appendChild(box)}
 card.appendChild(el("p","",q.stem||""));const area=el("div","bank-answer-area");const f=q.format||"";
 if(["single_best_answer","case_study_single_best_answer","multiple_response","case_study_multiple_response","case_study_extended_multiple_response"].includes(f)){
  const group=el("fieldset","bank-choice-group");const legend=el("legend","",f.includes("multiple")?"Select all that apply":"Select one answer");group.appendChild(legend);
  (q.options||[]).forEach(o=>{const input=document.createElement("input");input.type=f.includes("multiple")?"checkbox":"radio";input.name="ans-"+q.id;input.value=o.id;input.dataset.item=q.id;input.dataset.key=o.id;label(group,input,o.id+". "+o.text)});area.appendChild(group);
 }else if(f==="numeric_fill_in"){
  const input=document.createElement("input");input.type="number";input.step="any";input.id="bank-"+q.id+"-numeric";input.dataset.item=q.id;input.dataset.key="numeric";input.addEventListener("input",()=>{submitted=false;$("bankResult").replaceChildren()});fieldLabel(area,input,"Enter your numerical answer"+(q.unit?" ("+q.unit+")":""));area.appendChild(input);
 }else if(f==="cloze_dropdown"){
  (q.blanks||[]).forEach((b,i)=>{const s=field(area,q.id,b.id);fieldLabel(area,s,"Blank "+(i+1));b.options.forEach(v=>{const o=el("option","",v);o.value=v;s.appendChild(o)})});
 }else if(f==="matching"){
  (q.pairs||[]).forEach(p=>{const s=field(area,q.id,p.left);fieldLabel(area,s,p.left);q.pairs.forEach(v=>{const o=el("option","",v.right);o.value=v.right;s.appendChild(o)})});
 }else if(f==="ordered_response"||f==="case_study_ordered_response"){
  (q.options||[]).forEach(o=>{const line=el("div","bank-order-row");line.appendChild(el("span","",o.text));const s=field(line,q.id,o.id);fieldLabel(line,s,"Position for "+o.text);for(let i=1;i<=q.options.length;i++){const opt=el("option","",String(i));opt.value=String(i);s.appendChild(opt)}area.appendChild(line)});
 }else if(f==="matrix"||f==="case_study_matrix"){
  (q.rows||[]).forEach((r,i)=>{const s=field(area,q.id,String(i));fieldLabel(area,s,r.action||r.finding||("Row "+(i+1)));[...new Set((q.answer_rows||[]).map(x=>x[1]))].forEach(v=>{const o=el("option","",v);o.value=v;s.appendChild(o)})});
 }else area.appendChild(el("p","muted","This item format is not yet supported."));
 card.appendChild(area);return card
}
function collect(q){
 const ns=[...document.querySelectorAll('[data-item="'+q.id+'"]')],f=q.format;
 if(["single_best_answer","case_study_single_best_answer"].includes(f)){const n=ns.find(x=>x.type==="radio"&&x.checked);return n?n.value:null}
 if(["multiple_response","case_study_multiple_response","case_study_extended_multiple_response"].includes(f))return ns.filter(x=>x.type==="checkbox"&&x.checked).map(x=>x.value).sort();
 if(f==="numeric_fill_in"){const n=ns.find(x=>x.dataset.key==="numeric");return n&&n.value!==""?Number(n.value):null}
 if(f==="cloze_dropdown")return q.blanks.map(b=>{const n=ns.find(x=>x.dataset.key===b.id);return n?n.value:""});
 if(f==="matching")return q.pairs.map(p=>{const n=ns.find(x=>x.dataset.key===p.left);return [p.left,n?n.value:""]});
 if(f==="ordered_response"||f==="case_study_ordered_response")return ns.filter(x=>x.dataset.key).map(x=>[x.dataset.key,x.value]);
 if(f==="matrix"||f==="case_study_matrix")return q.rows.map((r,i)=>{const n=ns.find(x=>x.dataset.key===String(i));return [r.action||r.finding||("Row "+(i+1)),n?n.value:""]});
 return null
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function grade(q,u){
 const f=q.format;
 if(f==="numeric_fill_in")return typeof u==="number"&&Math.abs(u-Number(q.answer_numeric))<=Number(q.tolerance??q.accepted_tolerance??0.001);
 if(["single_best_answer","case_study_single_best_answer"].includes(f))return same(u,(q.answer||[])[0]||q.answer);
 if(["multiple_response","case_study_multiple_response","case_study_extended_multiple_response"].includes(f))return same(u,(q.answer||[]).slice().sort());
 if(f==="cloze_dropdown")return same(u,q.answer||[]);
 if(f==="matching")return same(u,q.answer_pairs||q.pairs.map(p=>[p.left,p.right]));
 if(f==="ordered_response"||f==="case_study_ordered_response"){const order=(q.answer_order||[]),positions=(u||[]).map(x=>Number(x[1])),unique=new Set(positions);if(positions.length!==order.length||unique.size!==order.length||positions.some(n=>!Number.isInteger(n)||n<1||n>order.length))return false;const got=(u||[]).slice().sort((a,b)=>Number(a[1])-Number(b[1])).map(x=>x[0]);return same(got,order)}
 if(f==="matrix"||f==="case_study_matrix")return same(u,q.answer_rows||[]);
 return false
}
function answerText(q){
 const f=q.format;
 if(f==="numeric_fill_in")return String(q.answer_numeric)+" "+(q.unit||"");
 if(["single_best_answer","case_study_single_best_answer"].includes(f)){const id=(q.answer||[])[0]||q.answer,o=(q.options||[]).find(x=>x.id===id);return o?id+". "+o.text:String(id)}
 if(["multiple_response","case_study_multiple_response","case_study_extended_multiple_response"].includes(f))return (q.answer||[]).map(id=>{const o=(q.options||[]).find(x=>x.id===id);return o?id+". "+o.text:id}).join("; ");
 if(f==="cloze_dropdown")return (q.blanks||[]).map((b,i)=>"Blank "+(i+1)+": "+((q.answer||[])[i]||b.answer)).join(" · ");
 if(f==="matching")return (q.answer_pairs||q.pairs.map(p=>[p.left,p.right])).map(p=>p[0]+" → "+p[1]).join("; ");
 if(f==="ordered_response"||f==="case_study_ordered_response")return (q.answer_order||[]).map((id,i)=>(i+1)+". "+((q.options||[]).find(o=>o.id===id)?.text||id)).join("; ");
 if(f==="matrix"||f==="case_study_matrix")return (q.answer_rows||[]).map(p=>p[0]+" → "+p[1]).join("; ");
 return "See rationale"
}
function feedback(q,correct){
 const box=el("div","feedback");box.appendChild(el("b","",correct?"Correct":"Review this answer"));box.appendChild(el("p","","Correct response: "+answerText(q)));box.appendChild(el("p","",q.rationale||"Review the relevant lesson."));
 if(q.distractor_rationales)Object.entries(q.distractor_rationales).forEach(([k,v])=>box.appendChild(el("p","muted",k+": "+v)));
 const refs=el("div","bank-sources");refs.appendChild(el("b","","References: "));
 (q.sources||[]).forEach(id=>{const s=sources[id];if(s){const a=el("a","",s.title);a.href=s.url;a.target="_blank";a.rel="noopener noreferrer";refs.appendChild(a);refs.appendChild(document.createTextNode(" · "))}});
 box.appendChild(refs);return box
}
function refreshHistory(){
 const target=$("bankHistory");if(!target)return;
 try{
  const rawLatest=localStorage.getItem("nclexQuestionBankLatest"),latest=rawLatest?JSON.parse(rawLatest):null;
  const rawHistory=localStorage.getItem("nclexQuestionBankHistory"),history=rawHistory?JSON.parse(rawHistory):[];
  if(!Array.isArray(history))throw Error("invalid history");
  if(latest&&Number.isFinite(latest.score)&&Number.isFinite(latest.total)&&latest.total>0&&latest.date){
   target.textContent="Last saved practice result: "+latest.score+"/"+latest.total+" ("+latest.percentage+"%) on "+new Date(latest.date).toLocaleDateString()+". "+history.length+" saved attempt"+(history.length===1?"":"s")+". Saved on this device only.";
  }else target.textContent=history.length+" saved practice attempt"+(history.length===1?"":"s")+" on this device. No valid latest result is available.";
  return true;
 }catch(e){target.textContent="Saved practice history could not be read on this device. Your current score can still be calculated.";return false}
}
function submit(){
 if(submitted)return;
 const incomplete=value=>value===null||value===""||(Array.isArray(value)&&(value.length===0||value.some(incomplete)));const missing=state.shown.filter(q=>incomplete(collect(q)));
 if(missing.length){$("bankResult").textContent="Please answer every question before submitting. "+missing.length+" remain unanswered.";return}
 submitted=true;let score=0;const details=[];
 state.shown.forEach(q=>{const ok=grade(q,collect(q));if(ok)score++;details.push({id:q.id,correct:ok})});
 const pct=Math.round(score/state.shown.length*100),result={date:new Date().toISOString(),score,total:state.shown.length,percentage:pct,details};
 let saved=false;
 try{
  const raw=localStorage.getItem("nclexQuestionBankHistory"),history=raw?JSON.parse(raw):[];
  if(!Array.isArray(history))throw Error("Saved history is not a list");
  const next=history.concat(result).slice(-50);
  localStorage.setItem("nclexQuestionBankHistory",JSON.stringify(next));
  localStorage.setItem("nclexQuestionBankLatest",JSON.stringify(result));
  saved=true;
 }catch(e){}
 const summary=el("div","feedback");summary.appendChild(el("h3","", "Your result: "+score+" / "+state.shown.length+" ("+pct+"%)"));summary.appendChild(el("p","","This is a practice-learning score, not a validated NCLEX pass prediction."));
 summary.appendChild(el("p","muted",saved?"Result saved on this device.":"Score calculated, but saving was incomplete. Your latest result or attempt history may not have been fully updated on this device."));
 $("bankResult").replaceChildren(summary);refreshHistory();
 state.shown.forEach(q=>{const card=document.querySelector('[data-question="'+q.id+'"]');const d=details.find(x=>x.id===q.id);if(card){card.appendChild(feedback(q,d.correct));card.querySelectorAll("input,select").forEach(control=>{control.disabled=true})}});
}
function resetAnswers(){
 // A retry starts a new set; submitted attempts remain in local history.
 drawNextSet();
}
async function init(){
 const status=$("bankStatus"),area=$("bankArea");if(!status||!area)return;
 try{
  const mr=await fetch("./question-bank/index.json");if(!mr.ok)throw Error("manifest unavailable");const manifest=await mr.json();
  const batches=await Promise.all(manifest.batches.map(async b=>{const r=await fetch(b.path);if(!r.ok)throw Error(b.id);return r.json()}));
  items=[];sources={};batches.forEach(b=>{(b.source_registry||[]).forEach(s=>sources[s.source_id]=s);items.push(...(b.items||[]))});
  if(new Set(items.map(q=>q.id)).size!==items.length)throw Error("duplicate question IDs");
  const cases={};items.forEach(q=>{if(q.case_id&&q.case_exhibit)cases[q.case_id]=q.case_exhibit});
  const selector=$("bankSetSize");selector.replaceChildren();[10,20,items.length].forEach(n=>{const o=el("option","",n===items.length?"All "+n+" questions":String(n));o.value=String(n);selector.appendChild(o)});selector.value="20";
  function draw(){
   const n=Number(selector.value),grouped=new Map(),units=[];
   items.forEach(q=>{if(q.case_id){if(!grouped.has(q.case_id))grouped.set(q.case_id,[]);grouped.get(q.case_id).push(q)}else units.push({type:"single",items:[q]})});
   grouped.forEach((questions,caseId)=>units.push({type:"case",caseId,items:questions}));
   const history=(()=>{try{const h=JSON.parse(localStorage.getItem("nclexQuestionBankHistory")||"[]");return Array.isArray(h)?h:[]}catch(e){return []}})();
   const seen=new Map();
   history.forEach((attempt,attemptIndex)=>{(attempt.details||[]).forEach(d=>{if(d&&d.id)seen.set(d.id,attemptIndex)})});
   const fresh=[],previous=[];
   units.forEach(unit=>{const used=unit.items.filter(q=>seen.has(q.id)).length;if(used===0)fresh.push(unit);else previous.push(unit)});
   const shuffle=list=>{for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
   shuffle(fresh);
   // Reuse prior questions only when the unused pool cannot fill this set.
   shuffle(previous);
   previous.sort((a,b)=>Math.min(...a.items.map(q=>seen.get(q.id)??-1))-Math.min(...b.items.map(q=>seen.get(q.id)??-1)));
   const chosen=[];let count=0;
   for(const unit of fresh.concat(previous)){if(count+unit.items.length<=n){chosen.push(unit);count+=unit.items.length}if(count>=n)break}
   state.shown=chosen.flatMap(unit=>unit.items);submitted=false;$("bankResult").replaceChildren();area.replaceChildren();
   let index=0;
   chosen.forEach(unit=>{
    if(unit.type==="single"){area.appendChild(render(unit.items[0],index++,cases));return}
    const section=el("section","bank-case-group");section.dataset.caseGroup=unit.caseId;
    const heading=el("div","bank-case-heading");heading.appendChild(el("h3","","Linked case practice"));heading.appendChild(el("p","muted",unit.items.length+" connected questions · answer in the order shown"));section.appendChild(heading);
    const exhibit=cases[unit.caseId];if(exhibit){const box=el("div","notice bank-case-exhibit");box.appendChild(el("b","","Client information"));box.appendChild(el("p","",exhibit));section.appendChild(box)}
    unit.items.forEach(q=>section.appendChild(render(q,index++,cases,false)));area.appendChild(section);
   });
   const unused=items.filter(q=>!seen.has(q.id)).length;
   status.textContent=items.length+" original draft questions available across "+batches.length+" batches. "+state.shown.length+" questions selected; "+unused+" have not yet appeared in a submitted attempt. New sets prioritise unseen questions and only reuse earlier questions when needed to fill the requested set. Linked case sets stay together. All items await qualified human clinical review.";
  }
  const drawNextSet=draw;selector.addEventListener("change",draw);draw();$("submitBank").addEventListener("click",submit);$("resetBank").addEventListener("click",resetAnswers);
  refreshHistory();
 }catch(e){status.textContent="The practice bank could not be loaded. Please refresh while online."}
}
window.addEventListener("DOMContentLoaded",init);
})();