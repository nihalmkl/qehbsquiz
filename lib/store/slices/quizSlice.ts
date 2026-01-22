import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';

export interface Option {
  _id?: string;
  text: string;
  correct: boolean;
}

export interface Question {
  _id?: string;
  id: string; 
  title: string;
  options: Option[];
  correctAnswer: string;
  explanation?: string;
}

export interface Quiz {
  _id: string; 
  title: string;
  duration: string;
  image: string;
  comments?: string;
  questions: Question[];
  createdAt?: string;
  updatedAt?: string;
}

interface QuizState {
  quizzes: Quiz[];
  currentQuiz: Quiz | null;
  loading: boolean;
  error: string | null;
}

const initialState: QuizState = {
  quizzes: [],
  currentQuiz: null,
  loading: false,
  error: null,
};

// ---------------- Async Thunk to Fetch ---------------
export const fetchQuizzes = createAsyncThunk('quiz/fetchQuizzes', async () => {
  const response = await fetch('/api/admin/quiz'); 
  const data = await response.json();
  return data as Quiz[];
});

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setCurrentQuiz: (state, action: PayloadAction<string>) => {
      state.currentQuiz = state.quizzes.find((q) => q._id === action.payload) || null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch quizzes';
      });
  },
});

export const { setCurrentQuiz } = quizSlice.actions;
export default quizSlice.reducer;