
function toast(message){
const container=document.getElementById('toastContainer');
if(!container) return;

const div=document.createElement('div');
div.className='toast align-items-center text-bg-success border-0 show mb-2';
div.innerHTML=`<div class="d-flex"><div class="toast-body">${message}</div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;

container.appendChild(div);
setTimeout(()=>div.remove(),3000);
}

function protect(role){
const user=JSON.parse(localStorage.getItem('currentUser'));
if(!user || user.role!==role){
window.location.href='../index.html';
}
}

function logout(){
localStorage.removeItem('currentUser');
window.location.href='../index.html';
}
