
const div=document.getElementById('cart');
function render(){
 div.innerHTML='';
 let items=getState().cart;
 div.innerHTML='Total items: '+items.length+'<br>Total cost: '+items.reduce((a,b)=>a+b.price,0);
}
subscribe(render);render();
