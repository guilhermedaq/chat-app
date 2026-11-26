import express, { json } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';


const app = express();
app.use(json());    
app.use(cors());

const port = process.env.PORT


app.listen(port || 3000, ()=>{
     console.log("servidor rodando")
})