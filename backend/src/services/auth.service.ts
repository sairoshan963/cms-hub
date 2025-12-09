import { Pool } from "pg";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "secret";
console.log('Auth service JWT_SECRET:', JWT_SECRET);

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'practocms2',
  user: 'postgres',
  password: 'Roshan@123',
});

export async function validateUser(email: string, password: string) {
  const res = await pool.query('SELECT * FROM "User" WHERE email = $1 LIMIT 1', [email]);
  const user = res.rows[0];
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return null;
  const { password: _p, ...safe } = user as any;
  return safe;
}

export function generateToken(payload: object, expiresIn = "4h") {
  console.log('Generating token with secret:', JWT_SECRET);
  // Casts are used to work around typing differences in jsonwebtoken v9 typings
  return jwt.sign(payload as any, JWT_SECRET as any, { expiresIn } as any) as string;
}
