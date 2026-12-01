const popup=document.querySelector('#popup');let dismissAction=null;
function closePopup(){dismissAction=null;if(popup.open)popup.close();}
function dismissPopup(){const fn=dismissAction;if(fn){dismissAction=null;fn();}else closePopup();}
document.querySelector('#closePopup').onclick=dismissPopup;
popup.addEventListener('cancel',e=>{e.preventDefault();dismissPopup();});
function showPopup(title,body,onDismiss=null){dismissAction=onDismiss;document.querySelector('#popupTitle').textContent=title;document.querySelector('#popupBody').innerHTML=body;if(!popup.open)popup.showModal();}
function showHelp(){const [title,items]=HELP[state.page];showPopup(title+' — Help','<p class="muted">Available functions on this screen</p>'+items.map(([name,desc])=>`<div class="help-item"><strong>${name}</strong><p>${desc}</p></div>`).join('')+'<div class="actions"><button onclick="closePopup()">Close</button></div>');}
