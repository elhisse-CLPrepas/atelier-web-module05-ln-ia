"use strict";
const progressKey="lnia-module05-progress-v1";
function renderChecklist(items){
 const root=document.querySelector("#checklist");root.replaceChildren();
 const saved=JSON.parse(localStorage.getItem(progressKey)||"{}");
 items.forEach(item=>{const label=document.createElement("label");label.className="check";const input=document.createElement("input");input.type="checkbox";input.checked=Boolean(saved[item.id]);const span=document.createElement("span");span.textContent=item.label;input.addEventListener("change",()=>{saved[item.id]=input.checked;localStorage.setItem(progressKey,JSON.stringify(saved));updateProgress(items,saved)});label.append(input,span);root.append(label)});
 updateProgress(items,saved);
}
function updateProgress(items,saved){const done=items.filter(i=>saved[i.id]).length;const pct=items.length?Math.round(done/items.length*100):0;document.querySelector("#progressLabel").textContent=`${pct} % · ${done}/${items.length}`;document.querySelector("#progressBar").style.width=`${pct}%`}
document.querySelector("#resetProgress").addEventListener("click",()=>{if(confirm("Réinitialiser toute la progression locale ?")){localStorage.removeItem(progressKey);document.querySelectorAll("#checklist input").forEach(i=>i.checked=false);document.querySelector("#progressLabel").textContent="0 %";document.querySelector("#progressBar").style.width="0%"}});window.LNIAProgress={renderChecklist};