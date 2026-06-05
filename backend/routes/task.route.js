import express from "express"
import { createTask, deleteTask, getAllTasks } from "../controller/task.controller.js"

const taskRouter=express.Router()

taskRouter.get("/", getAllTasks)

taskRouter.post("/", createTask)

taskRouter.delete("/:id", deleteTask)

export default taskRouter