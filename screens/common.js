const robot=()=>ROBOTS[state.robot];
const issues=()=>robot().faults.map(f=>f.title).join('; ')||'No active fault recorded';
function page(title,back='Dashboard'){content.innerHTML=`<button class="secondary" onclick="navigate('${back}')">‹ Back to ${back}</button><h1 class="page-title">${title}</h1><p class="muted">${state.robot} / ${robot().line} · Simulation</p>`;}
function card(title,body){content.insertAdjacentHTML('beforeend',`<section class="panel section"><h2>${title}</h2>${body}</section>`);}
function result(title,message,back='Dashboard'){showPopup(title,`<p class="result-text">${message}</p><div class="actions"><button onclick="navigate('${back}')">Back to ${back}</button></div>`,()=>navigate(back));}
function action(name){return `<button onclick="navigate('${name}')">${name}</button>`;}
