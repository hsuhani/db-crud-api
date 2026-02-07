const mongoose=require("mongoose");
async function connectDB(){
    await mongoose.connect("mongodb+srv://user-db:BVraZ9yI2xHlt9H5@completebackend.wehwoha.mongodb.net/db1")
    console.log("connected to db ")
}
module.exports=connectDB