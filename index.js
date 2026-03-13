import express from "express";
import mongoose from "mongoose";
//import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import cors from "cors";
import dotenv from 'dotenv';
import userRouter from "./routes/userRouter.js";
import listRouter from "./routes/listRouter.js";

dotenv.config();

const app = express();
app.use(cors());

//Middleware to parse JSON bodies
app.use(express.json());

app.use(
    (req, res, next) => {
        let token = req.header("Authorization")
        console.log("Token",token);

        if (token != null) {
            token = token.replace("Bearer ", "");
            jwt.verify(token, process.env.JWT_SECRET,
                (err,decoded) => {
                    if(decoded == null){
                        res.json({
                            message : "Invalid token please login again"
                        });
                        return
                    }else{
                        req.user = decoded
                        console.log(decoded);
                    }
                });
        }
        next();
    }
);

const connectionString = process.env.MONGO_URI;

mongoose.connect(connectionString).then(
    () => {
        console.log("Database connected");
    }
).catch(
    () => {
        console.log("Database connection failed");
    }
)

app.use("/api/users", userRouter);
app.use("/api/lists",listRouter);

app.listen(5000, () => {
    console.log("Server is started");
});