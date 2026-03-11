import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { IUser, CreateUserInput } from '../types/user';
import type { IRelation } from '../types/relation';
import { userApi } from '../api/userApi';
import { relationApi } from '../api/relationApi';

interface GraphContextType {
  users: IUser[];
  relations: IRelation[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
  createUser: (data: CreateUserInput) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  addHobby: (userId: string, hobby: string) => Promise<void>;
  linkUsers: (fromId: string, toId: string) => Promise<void>;
  unlinkUsers: (fromId: string, toId: string) => Promise<void>;
}

const GraphContext = createContext<GraphContextType | null>(null);

export function GraphProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<IUser[]>([]);
  const [relations, setRelations] = useState<IRelation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  const fetchGraph = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await relationApi.getGraph();
      setUsers(res.data.users);
      setRelations(res.data.relations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load graph');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGraph();
  }, [fetchGraph, refreshCount]);

  const refresh = useCallback(() => setRefreshCount((c) => c + 1), []);

  const createUser = useCallback(
    async (data: CreateUserInput) => {
      await userApi.create(data);
      refresh();
    },
    [refresh]
  );

  const deleteUser = useCallback(
    async (id: string) => {
      await userApi.delete(id);
      refresh();
    },
    [refresh]
  );

  const addHobby = useCallback(
    async (userId: string, hobby: string) => {
      await userApi.addHobby(userId, hobby);
      refresh();
    },
    [refresh]
  );

  const linkUsers = useCallback(
    async (fromId: string, toId: string) => {
      await relationApi.create(fromId, toId);
      refresh();
    },
    [refresh]
  );

  const unlinkUsers = useCallback(
    async (fromId: string, toId: string) => {
      await relationApi.remove(fromId, toId);
      refresh();
    },
    [refresh]
  );

  return (
    <GraphContext.Provider
      value={{
        users,
        relations,
        loading,
        error,
        refresh,
        createUser,
        deleteUser,
        addHobby,
        linkUsers,
        unlinkUsers,
      }}
    >
      {children}
    </GraphContext.Provider>
  );
}

export function useGraph() {
  const ctx = useContext(GraphContext);
  if (!ctx) throw new Error('useGraph must be used within GraphProvider');
  return ctx;
}
