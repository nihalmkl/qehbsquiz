import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface UserState {
  username: string;
  email: string;
  dob: string;
  avatar: string;
  loading: boolean;
}

const initialState: UserState = {
  username: 'Guest',
  email: '',
  dob: '',
  avatar: '',
  loading: false,
};

// Async Thunk to fetch user data
export const fetchUserProfile = createAsyncThunk('user/fetchUserProfile', async () => {
  const response = await fetch('/api/auth/me');
  if (!response.ok) throw new Error('Failed to fetch user');
  return await response.json();
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.username = action.payload.username;
        state.email = action.payload.email;
        state.dob = action.payload.dob;
        state.avatar = action.payload.avatar;
      })
      .addCase(fetchUserProfile.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default userSlice.reducer;