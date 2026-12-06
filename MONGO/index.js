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

const user1=new User({
    name:"Eve",
    email:"eve@yahoo.in",
    age:48,
});
const user2=new User({
    name:"John",
    email:"john@gmail.com",
    age:30,
    gender:"male",//this will not be saved in the database as it is not defined in the schema
});
user1.save();
user2.save();