import express from "express";
import cors from "cors";
import dotenv  from "dotenv";
import connectDb from "./config/db.js";
import routes from "./routes/userAuth.js";
dotenv.config();
connectDb();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000

app.use("/api/auth",routes);

app.listen(PORT,()=>{
      console.log(`server running on http://localhost:${PORT}`)
      
})

//http://localhost:5001/api/auth