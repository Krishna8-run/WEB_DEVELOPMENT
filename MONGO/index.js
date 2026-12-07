const mongoose=require("mongoose");
main()
    .then(()=>{
        console.log("connection successful");
    })
    .catch((err)=>console.log(err));


async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

const User=mongoose.model("User",userSchema);
const Employee=mongoose.model("Employee",userSchema);

// const user1=new User({
//     name:"Eve",
//     email:"eve@yahoo.in",
//     age:48,
// });
// const user2=new User({
//     name:"John",
//     email:"john@gmail.com",
//     age:30,
//     gender:"male",//this will not be saved in the database as it is not defined in the schema
// });
// user1.save();
// user2.save();

// User.insertMany([
//     { name:"Tony", email:"tony@gmail.com", age:25 },
//     { name:"Alice", email:"alice@gmail.com", age:30 },
//     { name:"Bob", email:"bob@gmail.com", age:35 },
//     { name:"Charlie", email:"charlie@gmail.com", age:40 },
// ]).then((data)=>{
//     console.log(data);
// });

// User.findOne({ age: { $gte: 48 } })
//    .then((res)=>{
//     console.log(res);
//    })
//    .catch((err)=>{
//     console.log(err);
//    });

//Update
// User.updateOne({name:"Eve"},{age:59})
//  .then((res)=>{
//     console.log(res);
//  })
//  .catch((err)=>{
//     console.log(err);
//  });

// User.findOneAndUpdate({name:"John"},{age:35})
//  .then((res)=>{
//     console.log(res);
//  })
//  .catch((err)=>{
//     console.log(err);
//  });

User.deleteOne({name:"Alice"})
 .then((res)=>{
    console.log(res);
 })
 .catch((err)=>{
    console.log(err);
 });
