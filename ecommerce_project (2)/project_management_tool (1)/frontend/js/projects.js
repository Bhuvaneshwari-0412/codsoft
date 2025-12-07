fetch('/api/projects').then(r=>r.json()).then(data=>{
 document.getElementById('project-list').innerHTML=data.map(p=>`
  <div>
   <h3>${p.name}</h3>
   <p>Deadline: ${p.deadline}</p>
  </div>
 `).join('');
});