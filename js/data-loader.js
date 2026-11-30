"use strict";
async function loadJson(path){
  const response=await fetch(path,{cache:"no-store"});
  if(!response.ok)throw new Error(`HTTP ${response.status} pour ${path}`);
  return response.json();
}
window.LNIA={loadJson};