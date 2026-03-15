const express = require('express')
const app = express()

app.get('/', (req,res)=>{
    res.send("Hello from Jenkins Docker API")
})

app.get('/api', (req,res)=>{
    res.json({
        message:"NodeJS API running from Jenkins Agent Docker container"
    })
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})