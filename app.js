const state={page:'login',robot:'Robot 01',user:null,role:null,records:[]};
const content=document.querySelector('#content');
const pages={'Dashboard':'dashboard','Emergency Operation':'emergency_operation','Notify Personnel':'notify_personnel','Report Emergency':'report_emergency','Request Relocation':'request_relocation','Robot Status':'robot_status','Safety Guide':'safety_guide','Advanced Control':'advanced_control'};
const locked=()=>['notify_personnel','report_emergency','request_relocation'].includes(state.page);
function authorized(){return state.role==='Maintenance Technician' && !!state.user;}
function render(){if(!state.user)state.page='login';else if(state.page==='advanced_control'&&!authorized())state.page='dashboard';updateHeader();document.querySelector('#robot').disabled=locked();({login:renderLogin,dashboard:renderDashboard,emergency_operation:renderEmergency,notify_personnel:renderNotify,report_emergency:renderReport,request_relocation:renderRelocation,robot_status:renderStatus,safety_guide:renderGuide,advanced_control:renderAdvanced}[state.page])();}
function navigate(name){closePopup();state.page=state.user?(pages[name]||name):'login';render();window.scrollTo(0,0);}
function loginSuccess(role='General Worker'){state.role=role;state.user=role==='Maintenance Technician'?'Maintenance 001':'Worker 001';navigate('Dashboard');showProfile(true);}
function signOut(){closePopup();resetConsole();state.user=null;state.role=null;state.page='login';render();}
initHeader();document.querySelector('#help').onclick=showHelp;render();
if(location.protocol==='https:' && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.warn);
