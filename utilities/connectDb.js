const mongoose = require("mongoose")
const {MONGODB_URL} = require("./config")
const connectDb = async ()=>{
    try{
        const connection = await mongoose.connect(MONGODB_URL)
        console.log("Database Connected Successfully....",connection.connection.host)  
        return true;
    }catch(err){
        if(err.name === "MongoServerSelectionError"){
            console.log("Check Your Db Connection")
            return false
        }
        return false
    }
}

module.exports = {connectDb}

 