import dotenv from 'dotenv'
import connectDB from './DB/index.js'
import { app } from './app.js'

dotenv.config({
    path:'./.env'
})

connectDB()
.then(() => {
    app.listen(process.env.PORT , () => {
        console.log(` server is connected successfully ${process.env.PORT}`)
    })
})
.catch((error) => {
    console.log('error coming' , error)
})


