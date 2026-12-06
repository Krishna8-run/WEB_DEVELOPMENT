const mysql=require("mysql2");
const express=require("express");
const app=express(); 
const path=require("path");
const methodOverride=require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection=mysql.createConnection({
    host:"localhost",
    user:"root",
    database:"delta_app",
    password:"9804855966"
});

//home route
app.get("/",(req,res)=>{
    let q='select count(*) from user';
    try{
    connection.query(q,(err,result)=>{
        if(err)
            throw err;
        else{
            let count=result[0]["count(*)"];
             res.render("home.ejs",{count});
        }
    });
}
catch(err){
    console.log(err);
     res.render("some error in DB.");
}
   
});
//show route
//  const {faker}=require('@faker-js/faker');

//  let getRandomUser=()=>{
//     return{
//        id:faker.string.uuid(),
//         username:faker.internet.username(),
//         email:faker.internet.email(),
//        password: faker.internet.password(),
//     };
//  };
//show route
app.get("/user",(req,res)=>{
    let q='select * from user';
     try{
        connection.query(q,(err,result)=>{
            if(err)
                throw err;
            else{
                  res.render("showusers.ejs",{result});      
            }
        });
     }
     catch(err){
        console.log(err);
        res.render("some error in DB.");
     }
});
//edit route
app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q=`select * from user where id='${id}'`;
    
    try{
        connection.query(q,(err,result)=>{
            if(err)
                throw err;
            else{
                let user=result[0];
                res.render("edit.ejs",{user});
            }
        });
    }
    catch(err){
        console.log(err);
        res.send("some error in DB.");
    }
});

//Update DB route
app.patch("/user/:id",(req,res)=>{
    res.send("updated");
});


app.listen("8080",()=>{
    console.log("server is listening to port 8080");
});

