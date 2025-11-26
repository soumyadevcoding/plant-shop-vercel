
let state={cart:[]};
const listeners=[];
function subscribe(fn){listeners.push(fn);}
function dispatch(action){
 if(action.type==='ADD'){ state.cart.push(action.item); }
 listeners.forEach(l=>l());
}
function getState(){return state;}
