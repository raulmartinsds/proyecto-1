import "dotenv/config"
import { neon } from "@neondatabase/serverless"

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
    throw new Error("No se ha configurado DATABASE_URL")
}

export const sql = neon(databaseUrl)