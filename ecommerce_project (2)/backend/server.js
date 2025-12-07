const express=require('express');
const app=express();
const cors=require('cors');
app.use(cors());
app.use(express.json());

app.get('/api/products',(req,res)=>{
  res.json([
    {id:1,name:"Product A",price:100},
    {id:2,name:"Product B",price:200}
  ]);
});

app.listen(3000,()=>console.log("Server running"));
