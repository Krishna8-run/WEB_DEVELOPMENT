const express =require ("express");
const app =express();
const port=8008;

app.use(express.urlencoded({extended:true}));
 app.use(express.json());

app.listen(port,()=>{
    console.log("server is running on port" +port);
});

app.get("/register",(req,res)=>{
    let {username ,password}=req.query;
    //console.log(req.body);  get request does not have body, so it will be undefined
      console.log(req.query);
    res.send(`get response called, Welcome ${username}`);
});

app.post("/register",(req,res)=>{
    let {username,password}=req.body;
    console.log(req.body);
    //console.log(req.query); post request does not have query, so it will be undefined
    res.send(`post response called, Welcome ${username}`);
});