import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import morgan from "morgan";
import { notFound } from "./middleware/notFound.js";
import users from "./routes/userRoute.js";
import products from "./routes/productRoute.js";

dotenv.config();
const app = express();

// middlewares
app.use(cors())
app.use(express.json())
app.use(morgan("tiny"));

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "app is healthy...."
    })
})

// start database
db()

// endpoints
app.use("/api/users", users);
app.use("/api/products", products);


// catch all routes not found
app.use(notFound)
// global error handler
app.use(errorHandler)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`farmer-service server running on port: ${PORT}`));