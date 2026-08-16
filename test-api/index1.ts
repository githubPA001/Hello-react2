// 
//import express, { type Express, type Request, type Response } from 'express';

// src/index.js
require("dotenv/config");
const express = require("express");
const cors = require("cors");
const prisma = require("./lib/prisma"); // -> src/prisma.js

const app = express();

app.use(cors());
app.use(express.json());

app.get("/info", (req: any, res: any) => {
  res.json({ msg: "API here!" });
});

// example route actually using prisma, so the import isn't dead code
// app.get("/users", async (req: any, res: any) => {
//   const users = await prisma.user.findMany();
//   res.json(users);
// });

app.listen(3001, () => {
  console.log("API started at 3001");
});