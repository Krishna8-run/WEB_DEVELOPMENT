const mongoose=require("mongoose");
main()
    .then(()=>{
        console.log("connection successful");
    })
    .catch((err)=>console.log(err));


async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookschema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type:String,
        required:false,
    },
    price:{
        type:Number,
        required:false,
        min:[1,"price should be greater than 0"],
    },
    discount:{
        type:Number,
        default:0,
    },
    genre:[String],
    category:{
        type:String,
        enum:["fiction","non-fiction"],
    },
});;

const Book=mongoose.model("Book", bookschema);//search db.books.find() in mongo shell to see the data in the collection

// let book1=new Book({
//     title:"how to kill a mocking bird",
//     author:"Harper Lee",
//     price:200,
// });

// let book2=new Book({
//     title:"Mathematics XII",
//     author:"R.D. Sharma",
//     price:300,
// });

// let book3=new Book({
//     author:"R.D. Sharma",
//     title:"Mathematics X",
//     price:250,
//     discount:20,
//     category:"non-fiction",
//     genre:["education","mathematics"],
// });

// book1.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// book2.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

// book3.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });

Book.findByIdAndUpdate(
    "6b16840aac8300b4b7336124",
    {price:-100},
    {runValidators:true}
)
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err.errors.price.properties.message);
});