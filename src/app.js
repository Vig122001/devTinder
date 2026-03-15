import express from "express";
import { config } from "./config/index.js";

const app = express();


app.use('/user', (req, res) => {
    res.send("Hello from USER")
})

app.use('/test', (req, res) => {
    res.send("Hello from TEST")
})

app.use('/', (req, res) => {
    res.send("Hello from HOME")
})

app.listen(config.PORT, () => {
    console.log(`Server started listening at port ${config.PORT}`)
})