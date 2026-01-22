import mongoose, { Schema, model, models } from 'mongoose';

const OptionSchema = new Schema({
  text: { type: String, required: true },
  correct: { type: Boolean, required: true },
});

const QuestionSchema = new Schema({
  id: { type: String, required: true }, 
  title: { type: String, required: true },
  options: [OptionSchema],
  correctAnswer: { type: String, required: true },
  explanation: { type: String },
});


const QuizSchema = new Schema({
  title:    { type: String, required: true },
  duration: { type: String, required: true },
  image:    { type: String, default: 'orange.png' },
  comments: { type: String },
  questions: [QuestionSchema], 
}, {
  timestamps: true
});

const Quiz = models.Quiz || model('Quiz', QuizSchema);

export default Quiz;