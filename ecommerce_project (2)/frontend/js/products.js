fetch('/api/products').then(r=>r.json()).then(d=>{
 document.getElementById('product-list').innerHTML=d.map(p=>`<div>
   <h3>${p.name}</h3><p>${p.price}</p>
 </div>`).join('');
});