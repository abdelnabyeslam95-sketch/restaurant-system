
const Store = {
users:[
{id:1,name:'Admin',email:'admin@restaurant.com',password:'123456',role:'admin'},
{id:2,name:'Kitchen',email:'kitchen@restaurant.com',password:'123456',role:'kitchen'},
{id:3,name:'Customer',email:'customer@restaurant.com',password:'123456',role:'customer'}
],

branches:[
{id:1,name:'Hurghada Branch',tables:20,busy:12},
{id:2,name:'Cairo Branch',tables:30,busy:18}
],

menu:[
{id:1,name:'Premium Burger',price:250,category:'main',rating:4.8,veg:false,best:true,image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop'},
{id:2,name:'Family Pizza',price:420,category:'family',rating:4.9,veg:false,best:true,image:'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop'},
{id:3,name:'Chocolate Cake',price:120,category:'dessert',rating:4.6,veg:true,best:false,image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1200&auto=format&fit=crop'},
{id:4,name:'Fresh Juice',price:70,category:'drinks',rating:4.5,veg:true,best:false,image:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=1200&auto=format&fit=crop'}
],

orders:[
{id:1001,status:'pending',customer:'Ahmed',type:'Delivery',total:450,items:['Burger','Juice']},
{id:1002,status:'preparing',customer:'Sara',type:'Hall',total:900,items:['Pizza']}
],

cart: JSON.parse(localStorage.getItem('cart')) || []
};

function saveState(){
localStorage.setItem('cart',JSON.stringify(Store.cart));
localStorage.setItem('restaurant-store',JSON.stringify(Store));
}
