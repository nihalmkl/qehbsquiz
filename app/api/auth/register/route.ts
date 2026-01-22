import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { SignJWT } from 'jose'; 

export async function POST(request: Request) {
  try {
    await connectDB();

    const { username, email, dob, password } = await request.json();

    if (!username || !email || !dob || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }


    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const newUser = await User.create({
      username,
      email,
      dob,
      password: hashedPassword,
      role: 'user'
    });

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
   
    const token = await new SignJWT({ 
      id: newUser._id.toString(), 
      username: newUser.username, 
      role: 'user' 
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('2h') 
      .sign(secret);

    const response = NextResponse.json({ 
      success: true, 
      message: "Account created and logged in!" 
    }, { status: 201 });

    response.cookies.set({
      name: 'user_token', 
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 2, 
    });

    return response;


  } catch (error) {
    console.error("Signup Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}