import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  forgotPasswordApi,
  getUserApi,
  loginUserApi,
  logoutApi,
  registerUserApi,
  resetPasswordApi,
  TLoginData,
  TRegisterData,
  updateUserApi
} from '@api';
import { deleteCookie, getCookie, setCookie } from '../../utils/cookie';
import { TUser } from '@utils-types';

type TAuthState = {
  user: TUser | null;
  isAuthChecked: boolean;
  loginRequest: boolean;
  registerRequest: boolean;
  userRequest: boolean;
  updateUserRequest: boolean;
  logoutRequest: boolean;
  passwordRequest: boolean;
  loginError: string | null;
  registerError: string | null;
  userError: string | null;
  updateUserError: string | null;
  passwordError: string | null;
};

const initialState: TAuthState = {
  user: null,
  isAuthChecked: false,
  loginRequest: false,
  registerRequest: false,
  userRequest: false,
  updateUserRequest: false,
  logoutRequest: false,
  passwordRequest: false,
  loginError: null,
  registerError: null,
  userError: null,
  updateUserError: null,
  passwordError: null
};

const saveTokens = (accessToken: string, refreshToken: string) => {
  setCookie('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
};

const removeTokens = () => {
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
};

export const registerUser = createAsyncThunk<TUser, TRegisterData>(
  'auth/registerUser',
  async (data) => {
    const response = await registerUserApi(data);
    saveTokens(response.accessToken, response.refreshToken);
    return response.user;
  }
);

export const loginUser = createAsyncThunk<TUser, TLoginData>(
  'auth/loginUser',
  async (data) => {
    const response = await loginUserApi(data);
    saveTokens(response.accessToken, response.refreshToken);
    return response.user;
  }
);

export const checkUserAuth = createAsyncThunk<TUser | null>(
  'auth/checkUserAuth',
  async () => {
    if (!getCookie('accessToken') && !localStorage.getItem('refreshToken')) {
      return null;
    }

    const response = await getUserApi();
    return response.user;
  }
);

export const updateUser = createAsyncThunk<TUser, Partial<TRegisterData>>(
  'auth/updateUser',
  async (data) => {
    const response = await updateUserApi(data);
    return response.user;
  }
);

export const logoutUser = createAsyncThunk<void>(
  'auth/logoutUser',
  async () => {
    await logoutApi();
    removeTokens();
  }
);

export const forgotPassword = createAsyncThunk<void, { email: string }>(
  'auth/forgotPassword',
  async (data) => {
    await forgotPasswordApi(data);
    localStorage.setItem('resetPassword', 'true');
  }
);

export const resetPassword = createAsyncThunk<
  void,
  { password: string; token: string }
>('auth/resetPassword', async (data) => {
  await resetPasswordApi(data);
  localStorage.removeItem('resetPassword');
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthErrors: (state) => {
      state.loginError = null;
      state.registerError = null;
      state.userError = null;
      state.updateUserError = null;
      state.passwordError = null;
    }
  },
  selectors: {
    selectUser: (state) => state.user,
    selectIsAuthChecked: (state) => state.isAuthChecked,
    selectLoginError: (state) => state.loginError,
    selectRegisterError: (state) => state.registerError,
    selectUpdateUserError: (state) => state.updateUserError,
    selectPasswordError: (state) => state.passwordError,
    selectLoginRequest: (state) => state.loginRequest,
    selectRegisterRequest: (state) => state.registerRequest,
    selectUpdateUserRequest: (state) => state.updateUserRequest,
    selectLogoutRequest: (state) => state.logoutRequest,
    selectPasswordRequest: (state) => state.passwordRequest
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.registerRequest = true;
        state.registerError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.registerRequest = false;
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.registerRequest = false;
        state.registerError = action.error.message || 'Ошибка регистрации';
      })
      .addCase(loginUser.pending, (state) => {
        state.loginRequest = true;
        state.loginError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loginRequest = false;
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loginRequest = false;
        state.loginError = action.error.message || 'Ошибка входа';
      })
      .addCase(checkUserAuth.pending, (state) => {
        state.userRequest = true;
        state.userError = null;
      })
      .addCase(checkUserAuth.fulfilled, (state, action) => {
        state.userRequest = false;
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(checkUserAuth.rejected, (state, action) => {
        state.userRequest = false;
        state.user = null;
        state.userError =
          action.error.message || 'Ошибка проверки пользователя';
        state.isAuthChecked = true;
      })
      .addCase(updateUser.pending, (state) => {
        state.updateUserRequest = true;
        state.updateUserError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.updateUserRequest = false;
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.updateUserRequest = false;
        state.updateUserError =
          action.error.message || 'Не удалось сохранить данные пользователя';
      })
      .addCase(logoutUser.pending, (state) => {
        state.logoutRequest = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.logoutRequest = false;
        state.user = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.logoutRequest = false;
        state.userError = action.error.message || 'Ошибка выхода';
      })
      .addCase(forgotPassword.pending, (state) => {
        state.passwordRequest = true;
        state.passwordError = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.passwordRequest = false;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.passwordRequest = false;
        state.passwordError =
          action.error.message || 'Не удалось отправить письмо восстановления';
      })
      .addCase(resetPassword.pending, (state) => {
        state.passwordRequest = true;
        state.passwordError = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.passwordRequest = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.passwordRequest = false;
        state.passwordError =
          action.error.message || 'Не удалось обновить пароль';
      });
  }
});

export const { clearAuthErrors } = authSlice.actions;

export const {
  selectUser,
  selectIsAuthChecked,
  selectLoginError,
  selectRegisterError,
  selectUpdateUserError,
  selectPasswordError,
  selectLoginRequest,
  selectRegisterRequest,
  selectUpdateUserRequest,
  selectLogoutRequest,
  selectPasswordRequest
} = authSlice.selectors;

export default authSlice.reducer;
