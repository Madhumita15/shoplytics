import { axiosInstance } from "@/lib/axiosInstance";
import { ENDPOINT } from "@/services/helper/endPoint";
import { getErrorMessage } from "@/services/helper/global.helper";
import { InitialState } from "@/typescript/interface/auth.interface";
import { LoginType, verifyEmail } from "@/typescript/type/auth.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteCookie, getCookie, setCookie } from "cookies-next";
const user = getCookie("user") ? JSON.parse(getCookie("user") as string) : null
const role = getCookie("role") as string ?? null
const accessToken = getCookie("accessToken") as string ??  null
const refreshToken = getCookie("refreshToken")as string ?? null


export const initialState: InitialState = {
  error: {
    loginError: null,
    userRegisterError: null,
    vendorRegisterError: null,
    verifyEmail: null,
    logout: null
  },
  loading: {
    loginLoading: false,
    userRegisterLoading: false,
    vendorRegisterLoading: false,
    verifyEmail: false,
    logout: false
  },
  user:  user,
  role: role,
  accessToken: accessToken,
  refreshToken: refreshToken
};



export const userRegister = createAsyncThunk(
  "user/register/slice", 
  async({data}: {data: FormData}, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.userRegister}`, data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

      return response.data

      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)




export const vendorRegister = createAsyncThunk(
  "vendor/register/slice", 
  async({data}: {data: FormData}, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.vendorRegister}`, data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

    
      return response.data

      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)



export const verifyEmailSlice = createAsyncThunk(
  "verify-email/slice", 
  async({data}: {data: verifyEmail}, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.verifyEmail}`, data)
  console.log("respon from redux slice email", response.data)
      return response.data

      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)

export const login = createAsyncThunk(
  "login/slice", 
  async({data}: {data: LoginType}, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.login}`, data)

      return response.data

      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)


export const logout = createAsyncThunk(
  "logout/slice",
  async(_, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.logout}`)
      return response.data
      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)


export const authSlice = createSlice({
  name: "auth/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userRegister.pending, (state)=>{
        state.loading.userRegisterLoading = true
        state.error.userRegisterError = null
      })
      .addCase(userRegister.fulfilled, (state)=>{
        state.error.userRegisterError = null
        state.loading.userRegisterLoading = false
      })
      .addCase(userRegister.rejected, (state, action)=>{
        state.loading.userRegisterLoading = false
        state.error.userRegisterError = action.payload as string || "Something went wrong"
      })
      .addCase(vendorRegister.pending, (state)=>{
        state.loading.vendorRegisterLoading = true
        state.error.vendorRegisterError = null
      })
      .addCase(vendorRegister.fulfilled, (state)=>{
        state.error.vendorRegisterError = null
        state.loading.vendorRegisterLoading = false
      })
      .addCase(vendorRegister.rejected, (state, action)=>{
        state.loading.vendorRegisterLoading = false
        state.error.vendorRegisterError = action.payload as string || "Something went wrong"
      })
      .addCase(verifyEmailSlice.pending, (state)=>{
        state.loading.verifyEmail = true
        state.error.verifyEmail = null
      })
      .addCase(verifyEmailSlice.fulfilled, (state)=>{
        state.error.verifyEmail = null
        state.loading.verifyEmail = false
      })
      .addCase(verifyEmailSlice.rejected, (state, action)=>{
        console.log("payload from email slice", action)
        state.error.verifyEmail = action.payload as string || "Something went wrong"
        state.loading.verifyEmail = false
      })
      .addCase(login.pending, (state)=>{
        state.loading.loginLoading = true
        state.error.loginError = null
      })
      .addCase(login.fulfilled, (state, action)=>{
        state.error.loginError = null
        state.loading.loginLoading = false
        state.accessToken = action.payload.accessToken
        state.refreshToken = action.payload.refreshToken
        state.user = action.payload.data
        state.role = action.payload.data.role
        console.log("response from redux", action.payload)
        setCookie("accessToken", action.payload.accessToken, {
          maxAge: 1 * 24 * 60 * 60 * 1000
        })
        setCookie("refreshToken", action.payload.refreshToken, {
          maxAge: 30 * 24 * 60 * 60 * 1000
        })
        setCookie("role", action.payload.data.role, {
          maxAge: 30 * 24 * 60 * 60 * 1000
        })
        setCookie("user",JSON.stringify(action.payload.data), {
        maxAge:  30 * 24 * 60 * 60 * 1000
        })
      })
      .addCase(login.rejected, (state, action)=>{
        state.error.loginError = action.payload as string || "Something went wrong"
        state.loading.loginLoading = false
      })
      .addCase(logout.pending, (state)=>{
        state.loading.logout = true;
        state.error.logout = null;
      })
      .addCase(logout.fulfilled, (state)=>{
        state.loading.logout = false;
        state.error.logout = null;
        deleteCookie("role")
        deleteCookie("user")
        deleteCookie("accessToken")
        deleteCookie("refreshToken")
      })
      .addCase(logout.rejected, (state, action)=>{
        state.loading.logout = false;
        state.error.logout = action.payload as string || "something went wrong"
      })
  },
});

export default authSlice.reducer;
