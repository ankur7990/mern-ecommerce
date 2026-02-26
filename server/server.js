import express from "express";
import dotenv from "dotenv";
dotenv.config();
const uri = process.env.MONGODB_URI;

const app = express();
app.use(express.json());

import mongoose from "mongoose";
import User from "./models/user.js";

async function connectDB() {
  await mongoose.connect(uri);
  console.log("DB connected successfully.");
}

connectDB();

app.get("/", async (req, res) => {
  console.log("get request");

  const findUser = await User.find();
  res.status(201).json({ data: findUser });
});

app.post("/users", async (req, res) => {
  console.log("incoming data...", req.body);
  //   const { name, email, password } = req.body;
  const createUser = await User.create(req.body);
  res.status(201).json({
    data: createUser,
  });
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log("server running at port 8000...");
});
