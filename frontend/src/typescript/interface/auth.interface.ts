import { UserType } from "../type/auth.type";

export interface InitialState {
  error: {
    loginError: string | null;
    userRegisterError: string | null;
    vendorRegisterError: string | null;
    verifyEmail: string | null;
    logout: string | null
  };
  loading: {
    loginLoading: boolean;
    userRegisterLoading: boolean;
    vendorRegisterLoading: boolean;
    verifyEmail: boolean;
    logout: boolean
  };
  user: UserType | null;
  role: string | null;
  accessToken: string | null;
  refreshToken: string | null
}