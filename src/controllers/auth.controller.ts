import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { db } from "../config/db";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../middleware/auth.middleware";

export const signup = async (req: Request, res: Response) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                message: "Request body is missing"
            });
        }
        const { name, email, password } = req.body;

        const [rows]: any = await db.query(
            "SELECT * FROM users WHERE email=?",
            [email]
        );

        if (rows.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            "INSERT INTO users(name,email,password) VALUES(?,?,?)",
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "User created"
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};


export const login = async (req: Request, res: Response) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                message: "Request body is missing"
            });
        }
        const { email, password } = req.body;

        const [rows]: any = await db.query(
            "SELECT * FROM users WHERE email=?",
            [email]
        );

        const user = rows[0];

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.JWT_SECRET as string,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            message: "Server Error"
        });
    }
};

export const profile = (req: AuthRequest, res: Response) => {
    res.json({
        user: req.user,
    });
};

