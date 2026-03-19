import { UserType } from '../enums/user-type';

export interface User {
  readonly username: string;
  readonly password: string;
  readonly type: UserType;
}

export interface Product {
  name: string;
  price: number;
  description?: string;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
}

export interface ReqresUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface ReqresUserPayload {
  name: string;
  job: string;
}

export type LoginResult =
  | { success: true }
  | { success: false; errorMessage: string };
