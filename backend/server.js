import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import { connectDb } from "./utils/connectDb.js"
import taskRouter  from "./routes/task.route.js"

const app=express()
const port=process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/tasks", taskRouter)

app.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is running!' });
});

app.use((err, req, res, next) => {
  console.error(err.stack, next);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});


app.listen(port, ()=>{
    console.log(`server is running on port ${port}`)
    connectDb()
})


process.on("SIGINT", async ()=>{
    console.log('Changed again to - Shutting down gracefully...');
    await mongoose.connection.close();
    process.exit(0);
})