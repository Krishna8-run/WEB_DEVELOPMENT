const mongoose=require("mongoose");
const Chat=require("./models/chat.js");
main()
 .then((req)=>{
    console.log("connection successful.");
 })
 .catch((err)=>{
    console.log(err);
 });

 async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");

 };

 let allChats=[
    {
        from:"Roshan",
        to:"Puja",
        message:"How old are you?",
        created_at:new Date(),
    },
    {
        from:"Rakesh",
        to:"mohit",
        message:"How are you?",
        created_at:new Date(),
    },
    {
        from:"Ram",
        to:"Shyam",
        message:"Where are you?",
        created_at:new Date(),
    },
    {
        from:"rajesh",
        to:"Ramesh",
        message:"what to do?",
        created_at:new Date(),
    },
 ];

 Chat.insertMany(allChats);