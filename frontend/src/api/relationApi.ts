import { request, BASE_URL } from './client';
import type { IRelation } from '../types/relation';
import type { IUser } from '../types/user';

export const relationApi = {
  create: (fromId: string, toId: string) =>
    request<IRelation>(`${BASE_URL}/relations`, {
      method: 'POST',
      body: JSON.stringify({ fromId, toId }),
    }),

  remove: (fromId: string, toId: string) =>
    request<IRelation>(`${BASE_URL}/relations`, {
      method: 'DELETE',
      body: JSON.stringify({ fromId, toId }),
    }),

  getGraph: () =>
    request<{ users: IUser[]; relations: IRelation[] }>(`${BASE_URL}/graph`),
};
