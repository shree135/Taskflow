import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
import routes from "./routes/taskRoutes.js"

dotenv.config()

const app=express()
const PORT=process.env.PORT || 5001

app.use(cors())
app.use(express.json())

app.use("/api/tasks",routes)
await connectDB()
app.listen(PORT,()=>{
    console.log(`Sever running on port ${PORT}`)
})

