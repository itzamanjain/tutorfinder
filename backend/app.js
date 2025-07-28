import cookieParser from "cookie-parser";
import cors from 'cors'
import express from 'express'
import router from "./router/user.router.js";

const app = express()

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json({limit:'16kb'}))
app.use(express.urlencoded({extended:true , limit:'16kb'}))
app.use(cookieParser())
app.use('/user' , router)

export {app}
