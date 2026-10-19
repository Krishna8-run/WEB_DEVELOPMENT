const express=require("express");
const app=express();
const port=8080;
const path=require("path");

app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts=[
{
    id:"1a",
    username:"apnacollege",
     content:"I love coding",
},
{
    id:"1b",
    username:"Krishna",
     content:"This is my first post",   
},
{
    id:"1c",
    username:"Radha",
     content:"Have a great day",   
},
{
    id:"1d",
    username:"Ram",
     content:"what is going on?",   
},
{
    id:"1e",
    username:"Hari",
     content:"Time to learn new things",   
},
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    let{username,content}=req.body;
    posts.push({username,content});
    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`listening to port ${port}`);
});

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    console.log(id);
    let post=posts.find((p)=> id === p.id);
    res.render("show.ejs",{post});
});
