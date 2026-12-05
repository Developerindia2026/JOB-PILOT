import { NextResponse } from 'next/server';
import pool from '@/lib/databaseConnect';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request: Request) {
  try {
    const { name, email, phone, password } = await request.json();

    if (!name || !email || !phone) {
      return NextResponse.json({ message: 'data not recieved' }, { status: 403 });
    }

    const hashPassword = await bcrypt.hashSync(password, 10);

    const DatabaseAddon = await pool.query(
      `INSERT INTO users (name, email, phone, password, active_plan) values ($1, $2, $3, $4, $5) returning id, name, email, password, active_plan`,
      [name.trim(), email.trim().tolowercase(), hashPassword, 'free']
    );

    const Token = await jwt.sign(
      {
        email: email,
        username: name,
      },
      process.env.JWTKEY,
      {
        expiresIn: '7d',
      }
    );

    const response = NextResponse.json({ message: 'signup successfully' }, { status: 200 });

    return response.cookies.set('token', Token);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'invalid eror' }, { status: 500 });
  }
}
