import express from "express";
import cors from "cors";
import prisma from "./prismaClient.js";
// const prisma = require("./prismaClient");

//const express = require('express');

const app = express();
app.use(cors());
const port = 8000;

app.get("/info", (req, res) => {
    res.json({ message: "hello from first API call//"});
});

 const server = app.listen(port , ()=> {
    console.log("API is listening at port 3001");
});

const gracefulShutdown = async () => {
    await prisma.$disconnect();
    server.close(() => {
        console.log("API closed");
        process.exit(0);
    });
}

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);

