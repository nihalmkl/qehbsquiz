import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function GET() {
  try {
    await connectDB();
    
    const cookieStore = await cookies();
    const token = cookieStore.get('user_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    
    
    const { payload } = await jwtVerify(token, secret);

    const user = await User.findById(payload.id).select('-password');

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      username: user.username,
      dob: user.dob || '2013-03-21',
      email: user.email,
      avatar: user.avatar || "https://i.pravatar.cc/300?u=profile" 
    });

  } catch (error: any) {
    console.error("JWT Verification Error:", error.message); 
    
    return NextResponse.json({ error: 'Invalid token', details: error.message }, { status: 401 });
  }
}