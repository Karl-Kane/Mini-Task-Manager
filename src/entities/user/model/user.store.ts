import { create } from 'zustand';
import { api } from '@/shared/api';
import type { User } from './types';

interface UserState {
  users: User[];
  byId: Record<string, User>;
  fetchUsers: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  byId: {},
  fetchUsers: async () => {
    const { data } = await api.get<User[]>('/users');
    set({
      users: data,
      byId: Object.fromEntries(data.map((u) => [u.id, u])),
    });
  },
}));
