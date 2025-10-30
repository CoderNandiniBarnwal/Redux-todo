import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import toast from "react-hot-toast";

const initialState = {
  todos: [],
  loading: false,
  error: null,
};

export const fetchTodos = createAsyncThunk(
  "todo/fetchAll",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(`http://localhost:8001/todo/getAll`);
      return res.data.data; // Ensure it returns an array
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching todos");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const addTodo = createAsyncThunk("todo/add", async (data, thunkAPI) => {
  try {
    const res = await axios.post(`http://localhost:8001/todo/create`, data);
    return res.data.data; // Ensure it returns an array
  } catch (error) {
    toast.error(error.response?.data?.message || "Error adding todo");
    return thunkAPI.rejectWithValue(error.response?.data);
  }
});

export const editTodo = createAsyncThunk(
  "todo/edit",
  async ({ id, data }, thunkAPI) => {
    try {
      const res = await axios.put(
        `http://localhost:8001/todo/update/${id}`,
        data
      );
      return res.data.data; // Ensure it returns an array
    } catch (error) {
      toast.error(error.response?.data?.message || "Error editing todo");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const deleteTodo = createAsyncThunk(
  "todo/delete",
  async (id, thunkAPI) => {
    try {
      const res = await axios.delete(`http://localhost:8001/todo/delete/${id}`);
      return res.data.data; // Ensure it returns an array
    } catch (error) {
      toast.error(error.response?.data?.message || "Error deleting todo");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      //FETCH
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload.data;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })

      //ADD
      .addCase(addTodo.fulfilled, (state, action) => {
        if (action.payload) {
          state.todos.unshift(action.payload); // ✅ insert on top instantly
        }
      })
      // Edit
      .addCase(editTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex(
          (t) => t._id === action.payload._id
        );
        if (index !== -1) state.todos[index] = action.payload;
      })
      // Delete
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((t) => t._id !== action.payload);
      });
  },
});

export default todoSlice.reducer;
