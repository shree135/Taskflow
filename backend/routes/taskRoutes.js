import express from "express"
import { getTask, postTask, updateTask, deleteTask } from "../controllers/taskcontrollers.js"

const routes=express.Router()

routes.get("/",getTask)
routes.post("/",postTask)
routes.put("/:id",updateTask)
routes.delete("/:id",deleteTask)

export default routes