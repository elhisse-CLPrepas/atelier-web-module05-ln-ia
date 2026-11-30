import { pathToFileURL } from 'node:url';
import { mkdir, writeFile } from 'node:fs/promises';
// Usage : node tools/check-links-ui.mjs CHEMIN/playwright-core/index.mjs [URL]
const { chromium } = await import(pathToFileURL(process.argv[2]).href);
const base=process.argv[3] || 'http://127.0.0.1:8091/';
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});
const page=await context.newPage();
const results=[], errors=[];
page.on('pageerror',e=>errors.push(e.message));
const check=(name,ok,observed)=>{results.push({name,status:ok?'RÉUSSI':'ÉCHEC',observed});};
try {
 await page.goto(base);await page.waitForSelector('#sessionsGrid .card');
 check('Chargement des séances',await page.locator('#sessionsGrid .card').count()===4,'4 séances attendues');
 const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>({href:a.href,label:a.textContent.trim()})));
 for(const link of links){const u=new URL(link.href);if(u.origin!==new URL(base).origin)continue;
  if(u.hash && u.pathname===new URL(base).pathname){check('Ancre '+u.hash,await page.locator('[id]').evaluateAll((nodes,id)=>nodes.some(n=>n.id===id),decodeURIComponent(u.hash.slice(1))),link.label);}
  else {const r=await context.request.get(u.href);check('Lien '+u.pathname,r.ok(),'HTTP '+r.status());}
 }
 const replay=page.getByRole('link',{name:'▶ Regarder le replay S19 ↗'});
 const requests=[];context.on('request',r=>requests.push(r.url()));
 const [popup]=await Promise.all([page.waitForEvent('popup'),replay.click()]);
 await popup.waitForURL(/drive\.google\.com/,{waitUntil:'commit',timeout:20000}).catch(()=>{});
 check('Bouton replay : ouverture vers Drive',requests.some(u=>u.includes('drive.google.com/file/d/1DqTOU05riYoKgsF-f4WqCF2jDXiymBn7/')),'Requête de navigation vers le fichier attendu ; accès distant distinct du bouton');
 results.push({name:'Lecture distante du replay',status:'NON TESTÉ',observed:'La lecture et les droits Drive doivent être vérifiés avec le compte du lecteur. URL du nouvel onglet : '+popup.url()});await popup.close();
 await page.locator('#promptFilter').selectOption('19');
 check('Filtre des prompts S19',await page.locator('#promptsList .prompt-card').count()>0 && (await page.locator('#promptsList').innerText()).includes('19'),'Prompts affichés après sélection');
 await page.locator('#promptsList button').first().click();
 check('Copie de prompt',(await page.evaluate(()=>navigator.clipboard.readText())).length>50,'Presse-papiers non vide');
 await page.locator('#checklist input').first().check();
 await page.reload();await page.waitForSelector('#checklist input');
 check('Progression conservée',await page.locator('#checklist input').first().isChecked(),'Rechargement dans un contexte de test isolé');
 page.once('dialog',d=>d.accept());await page.locator('#resetProgress').click();
 check('Réinitialiser la progression',await page.locator('#checklist input:checked').count()===0,'Confirmation acceptée dans le contexte de test');
 await page.setViewportSize({width:390,height:844});
 await page.locator('#menuBtn').click();await page.locator('#nav a[href="#ressources"]').click();
 check('Menu mobile et liaison Ressources',await page.locator('#menuBtn').getAttribute('aria-expanded')==='false' && new URL(page.url()).hash==='#ressources','Menu fermé après navigation');
 check('Affichage mobile sans débordement',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Largeur 390 px');
 await page.emulateMedia({reducedMotion:'reduce'});
 check('Animation désactivée si demandée',await page.locator('.replay-cover').evaluate(e=>getComputedStyle(e).animationName)==='none','prefers-reduced-motion: reduce');
 await mkdir('docs/recette-replay',{recursive:true});
 await page.goto(base);await page.waitForSelector('#sessionsGrid .card');await page.screenshot({path:'docs/recette-replay/mobile.png',fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:'docs/recette-replay/desktop.png',fullPage:true});
 await page.getByRole('link',{name:'Ouvrir la séance S20',exact:true}).click();
 check('Bouton S20',new URL(page.url()).pathname.endsWith('/seance-20.html'),'Navigation réelle vers S20');
 await page.setViewportSize({width:390,height:844});
 check('Navigation S20 visible sur mobile',await page.getByRole('link',{name:'Supports',exact:true}).isVisible(),'Navigation de clôture');
 const s20Links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>a.href));
 for(const href of s20Links){const u=new URL(href);if(u.origin!==new URL(base).origin || u.hash)continue;const r=await context.request.get(href);check('Lien S20 '+u.pathname,r.ok(),'HTTP '+r.status());}
 await page.goto(base+'laboratoire-seance-19-v2/index.html');await page.waitForSelector('#resources-grid .card');
 check('Laboratoire S19',await page.locator('#resources-grid .card').count()>0,'Ressources JSON affichées');
 check('Console JavaScript',errors.length===0,errors);
} finally {
 await browser.close();await mkdir('docs/recette-replay',{recursive:true});
 await writeFile('docs/recette-replay/resultats.json',JSON.stringify({date:new Date().toISOString(),base,results,limits:['Accès et lecture de la vidéo Drive à vérifier avec les droits du lecteur.','Installation PWA, hors connexion et publication publique non testés.']},null,2));
 console.log(JSON.stringify({checks:results.length,failed:results.filter(r=>r.status==='ÉCHEC')},null,2));
 if(results.some(r=>r.status==='ÉCHEC'))process.exitCode=1;
}
