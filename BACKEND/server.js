import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import debugLog from "debug";
import user from "./models/useer.model.js";


const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());
app.use(morgan("dev"))


dotenv.config();

const PORT = process.env.PORT || 5000;  

app.get('/', (req, res) =>{ 
    res.json({ ok: true, msg: 'StoreSprint API running' })});


connectDB
app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);
}   );

