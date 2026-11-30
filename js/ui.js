"use strict";
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node}
function clear(node){node.replaceChildren()}
function copyText(text,button){const fallback=()=>{const area=document.createElement("textarea");area.value=text;document.body.append(area);area.select();document.execCommand("copy");area.remove()};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).catch(fallback)}else fallback();button.textContent="Copié";setTimeout(()=>button.textContent="Copier",1200)}
window.LNIAUI={el,clear,copyText};