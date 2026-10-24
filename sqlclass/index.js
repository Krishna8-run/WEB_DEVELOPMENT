//using node.js
const mysql =require("mysql2");

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: '9804855966',
});

try{
    connection.query("SHOW TABLES", (err,result)=>{
        if(err) 
            throw err;
        else{
        console.log(result);
        }
    });
}
catch(err){
    console.log(err);
}
connection.end();

//for practice
const {faker} =require('@faker-js/faker');

let  getRandomUser = () => {
  return {
    id: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
};
 console.log(getRandomUser());