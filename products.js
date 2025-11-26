
const plants=[
 {id:1,name:'Aloe',price:10},
 {id:2,name:'Snake Plant',price:12},
 {id:3,name:'Pothos',price:8},
 {id:4,name:'Fern',price:9},
 {id:5,name:'ZZ Plant',price:15},
 {id:6,name:'Spider Plant',price:7},
];
let countSpan=document.getElementById('count');
subscribe(()=>{countSpan.textContent=getState().cart.length;});
const div=document.getElementById('products');
plants.forEach(p=>{
 let btn=document.createElement('button');
 btn.textContent='Add to Cart';
 btn.onclick=()=>{dispatch({type:'ADD',item:p});btn.disabled=true;};
 let d=document.createElement('div');
 d.textContent=p.name+' $'+p.price;
 d.appendChild(btn);
 div.appendChild(d);
});
