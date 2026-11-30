"use strict";
const slides=[...document.querySelectorAll(".slide")];
const counter=document.querySelector("#counter");
let current=0;
function show(index){
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));
  counter.textContent=`${current+1} / ${slides.length}`;
  document.title=`${current+1}/${slides.length} — ${slides[current].dataset.title} — Séance 20`;
}
document.querySelector("#prev").addEventListener("click",()=>show(current-1));
document.querySelector("#next").addEventListener("click",()=>show(current+1));
document.querySelector("#full").addEventListener("click",()=>document.documentElement.requestFullscreen?.());
document.addEventListener("keydown",event=>{
  if(["ArrowRight","PageDown"," "].includes(event.key)){event.preventDefault();show(current+1)}
  if(["ArrowLeft","PageUp"].includes(event.key)){event.preventDefault();show(current-1)}
  if(event.key==="Home")show(0);
  if(event.key==="End")show(slides.length-1);
  if(event.key.toLowerCase()==="f")document.documentElement.requestFullscreen?.();
});
show(0);
