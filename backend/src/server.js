import express from "express"
import { ENV } from "./lib/env.js";


const app = express()

console.log(process.env.port)

app.get("/",(req,res)=>{
  req.statusCode(200).json({msg:"success from backend"})
})

app.listen(3000,()=>console.log("serve is running on port",ENV.PORT))