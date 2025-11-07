const express=require('express')
const mysqlPool = require('./config/db')
const app=express()
const PORT=8080

app.use(express.json());
app.use('/api/v1/studnet',require('./routes/studentroutes'))

app.get('/test',(req,res)=>{
    res.status(200).send({
        success:true,
        message:'Hello Working'
    })
})

mysqlPool.query('SELECt 1').then(()=>{

    console.log("Connection Started");
    
    app.listen(PORT,()=>{
    console.log("Server Started");
})
}).catch(()=>{
    console.log("Connection not Created!");
    
})
