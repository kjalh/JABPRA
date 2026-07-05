import express from "express"
import { config } from "./config.mjs"
import { connectDB } from "./db/database.mjs"
import authRouter from "../server_pra/router/auth.mjs"
import postsRouter from "./router/posts.mjs"
import { MongoClient } from "mongodb"
import path from "path"               
import { fileURLToPath } from "url"
// const {ObjectId, ReturnDocument } = require("mongodb")

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 8080

const url = "mongodb://gmltmd:Z7NeBuqEqiLCUbGb@ac-jxeltkn-shard-00-00.bavei4g.mongodb.net:27017,ac-jxeltkn-shard-00-01.bavei4g.mongodb.net:27017,ac-jxeltkn-shard-00-02.bavei4g.mongodb.net:27017/?ssl=true&replicaSet=atlas-nl4atd-shard-0&authSource=admin&appName=Cluster0" 
const client = new MongoClient(url)

const dbName = "Xdb"
let memoCollection

app.use(express.json())
app.use("/auth", authRouter)
app.use("/post", postsRouter)

app.use(express.static(path.join(__dirname,"public")))

connectDB().then(() => {
    app.listen(config.host.port, () => {
        console.log("DB/웹 서버 실행 중...")
    })
}).catch(console.err)



app.post("/auth/signup", async(req, res) => { // resr 오타 수정
    try {
        // 1. 프론트엔드에서 보낸 데이터 꺼내기
        const { userid, password, email, name } = req.body;

        // 2. 백엔드에서도 데이터가 다 왔는지 한 번 더 검사 (안전장치)
        if (!userid || !password || !email || !name) {
            // 400 Bad Request: 클라이언트가 잘못 보냄
            return res.status(400).json({ message: "정보가 누락되었습니다. 전부 입력해주세요." });
        }

        // const db = client.db(dbName);
        const usersCollection = db.collection("users"); 

        await usersCollection.insertOne({ 
            userid: userid, 
            password: password, 
            email: email, 
            name: name 
        });

        res.status(201).json({ message: "회원가입이 성공적으로 완료되었습니다!" });
        
    } catch(error) {
        console.error("회원가입 DB 저장 중 오류:", error);
        res.status(500).json({ message: "서버 오류로 회원가입에 실패했습니다." });
    }
});

app.use((req, res) => {
    res.sendStatus(404)
})