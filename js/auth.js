
document.getElementById('loginForm').addEventListener('submit',(e)=>{
e.preventDefault();

const email=document.getElementById('email').value;
const password=document.getElementById('password').value;
const role=document.getElementById('role').value;

const user=Store.users.find(u=>u.email===email && u.password===password && u.role===role);

if(user){
localStorage.setItem('currentUser',JSON.stringify(user));
toast('تم تسجيل الدخول بنجاح');

setTimeout(()=>{
if(role==='admin') location.href='admin/dashboard.html';
if(role==='kitchen') location.href='kitchen/dashboard.html';
if(role==='customer') location.href='customer/menu.html';
},1000);

}else{
toast('بيانات الدخول غير صحيحة');
}
});
