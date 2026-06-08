import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/auth.routes";

const app = express();

app.use(express.json({
    type: [
        'application/json',
        'text/plain'
    ]
}));
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/auth", authRoutes);

export default app;
