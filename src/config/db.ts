import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const db = mysql.createPool({
    host: process.env.BD.DB_HOST,
    user: process.env.BD.DB_USER,
    password: process.env.BD.DB_PASSWORD,
    database: process.env.BD.DB_NAME,
})

export interface User {

}
