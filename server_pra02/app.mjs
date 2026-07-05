import express from "express"
import path from "path"
import { MongoClient } from "mongodb"
import ObjectId from "mongodb"
import ReturnDocument from "mongodb"

import { config } from "./config.mjs"
import { connectDB } from "./db/database.mjs"
import authRouter from "./router/auth.mjs"
import postsRouter from "./router/posts.mjs"
import { fileURLToPath } from "url"

const app = express()
const PORT = 8080

app.use(express.json())
app.use("/auth", authRouter)
app.use("/post", postsRouter)

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
app.use(express.static(path.join(__dirname,"public")))

const url = "mongodb://gmltmd:Z7NeBuqEqiLCUbGb@ac-jxeltkn-shard-00-00.bavei4g.mongodb.net:27017,ac-jxeltkn-shard-00-01.bavei4g.mongodb.net:27017,ac-jxeltkn-shard-00-02.bavei4g.mongodb.net:27017/?ssl=true&replicaSet=atlas-nl4atd-shard-0&authSource=admin&appName=Cluster0"
const client = new MongoClient(url)

app.use((req, res) => {
    res.sendStatus(404)
})

const dbName = "Xdb"
let XdbCollection


connectDB().then(() => {
    app.listen(config.host.port, () => {
        console.log("DB/웹 서버 실행 중...")
    })
}).catch(console.err)

async function startServer() { // 비동기로 연결
    try {
        await client.connect()
        console.log("MongoDB 연결 성공!!")

        const db = client.db(dbName)
        XdbCollection = db.collection("Xdb")

        app.listen(PORT, () => {
            console.log("서버 실행 중...")
        })
    } catch (error) {
        console.log("MongoDB 연결 실패: ", error)
    }
}

startServer()
