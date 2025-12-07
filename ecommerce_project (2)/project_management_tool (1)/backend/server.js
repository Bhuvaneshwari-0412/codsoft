const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());

app.get('/api/projects',(req,res)=>{
 res.json([
  {id:1,name:"Project Alpha",deadline:"2025-12-20"},
  {id:2,name:"Project Beta",deadline:"2026-01-10"}
 ]);
});

app.listen(3000,()=>console.log("Server running"));
