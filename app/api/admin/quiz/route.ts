import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Quiz from '@/models/Quiz';

export async function POST(request: Request) {
  try {
    await connectDB(); 

    const body = await request.json();
    const { title, duration, image, comments, questions } = body;

    if (!title || !questions || questions.length === 0) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

 
    const newQuiz = await Quiz.create({
      title,
      duration,
      image,
      comments,
      questions,
    });

    return NextResponse.json({ success: true, quizId: newQuiz._id });

  } catch (error) {
    console.error("Quiz Error:", error);
    return NextResponse.json({ error: "Failed to create quiz" }, { status: 500 });
  }
}


export async function GET() {
  try {
    await connectDB();
    
    const quizzes = await Quiz.find().sort({ createdAt: -1 });
    
    return NextResponse.json(quizzes);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch quizzes" }, { status: 500 });
  }
}