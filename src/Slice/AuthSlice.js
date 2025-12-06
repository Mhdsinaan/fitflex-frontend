import React from 'react'
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


function AuthSlice() {

    const loginuser=createAsyncThunk(
        /api/Auth/login
    )
  return (
    <div>AuthSlice</div>
  )
}

export default AuthSlice