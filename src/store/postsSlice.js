import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const response = await axios.get(`${BASE_URL}/posts`);
  return response.data;
});

export const fetchPostById = createAsyncThunk('posts/fetchPostById', async (postId) => {
  const [postResponse, commentsResponse] = await Promise.all([
    axios.get(`${BASE_URL}/posts/${postId}`),
    axios.get(`${BASE_URL}/posts/${postId}/comments`)
  ]);
  return {
    ...postResponse.data,
    comments: commentsResponse.data
  };
});

export const createPost = createAsyncThunk('posts/createPost', async (postData) => {
  const response = await axios.post(`${BASE_URL}/posts`, {
    ...postData,
    userId: 1
  });
  return response.data;
});

export const updatePost = createAsyncThunk('posts/updatePost', async (postData) => {
  const response = await axios.put(`${BASE_URL}/posts/${postData.id}`, postData);
  return response.data;
});

export const deletePost = createAsyncThunk('posts/deletePost', async (postId) => {
  await axios.delete(`${BASE_URL}/posts/${postId}`);
  return postId;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    currentPost: null,
    userPosts: [],
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.userPosts = action.payload.filter(post => post.userId === 1);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.currentPost = action.payload;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.push(action.payload);
        if (action.payload.userId === 1) {
          state.userPosts.push(action.payload);
        }
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.items.findIndex(post => post.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        const userIndex = state.userPosts.findIndex(post => post.id === action.payload.id);
        if (userIndex !== -1) {
          state.userPosts[userIndex] = action.payload;
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter(post => post.id !== action.payload);
        state.userPosts = state.userPosts.filter(post => post.id !== action.payload);
      });
  }
});

export default postsSlice.reducer;
