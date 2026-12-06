const mysql =require("mysql2");
const connection =mysql.createConnection({
    host:'localhost',
    user: 'root',
    database: 'delta_app',
    password:'9804855966'
});
//query
let q ="insert into user(id,username,email,password) values ?";

//Generate false data
 const {faker}=require('@faker-js/faker');

 let getRandomUser=()=>{
    return[
        faker.string.uuid(),
        faker.internet.username(),
        faker.internet.email(),
        faker.internet.password(),
     ];
 } 

let data=[];
for(let i=1;i<=100;i++){
    data.push(getRandomUser());
}

try{
    connection.query(q,[data],(err,result)=>{
        if(err)
            throw err;
        else
            console.log(result);
    });
}
catch(err){
    console.log(err);
}
connection.end();


