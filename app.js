const express = require("express")
const app = express()
const {PORT} = require("./utilities/config")
const DbRoute = require("./Routes/dbOprations")
const {connectDb} = require("./utilities/connectDb")


app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/db",DbRoute)

app.get("/",(req,res)=>{
    res.send("Hello from Db default route")
})

const startServer = async ()=>{
    try{
        const res = await connectDb()

        if(!res){
            console.log("Database Connection Error...\n")
            return
        }
     app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})
    }catch(error){
        console.log("Error to start server.. ",error)
    }
}

startServer()