const express=require('express')
const app=express()

app.get('/',(req,res)=>{
    app.send("hiii Arunikaa ggg")
})

app.listen(4000,()=>){
    app.send("Server is successfully run in port 4000")
}