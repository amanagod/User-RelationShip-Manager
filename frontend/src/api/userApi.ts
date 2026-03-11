import { request, BASE_URL } from './client';
import type { IUser, CreateUserInput, UpdateUserInput } from '../types/user';

export const userApi = {
  getAll: () => request<IUser[]>(`${BASE_URL}/users`),

  getById: (id: string) => request<IUser>(`${BASE_URL}/users/${id}`),

  create: (data: CreateUserInput) =>
    request<IUser>(`${BASE_URL}/users`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: string, data: UpdateUserInput) =>
    request<IUser>(`${BASE_URL}/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  addHobby: (id: string, hobby: string) =>
    request<IUser>(`${BASE_URL}/users/${id}/hobbies`, {
      method: 'PATCH',
      body: JSON.stringify({ hobby }),
    }),

  delete: (id: string) =>
    request<IUser>(`${BASE_URL}/users/${id}`, { method: 'DELETE' }),
};
