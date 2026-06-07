import { apiClient } from '@/features/users/api/client';
import { USERS_PAGE_SIZE } from '@/features/users/constants';
import type { User, UsersResponse } from '@/features/users/types/user';

export interface FetchUsersPageParams {
  limit?: number;
  skip?: number;
}

export async function fetchUsersPage({
  limit = USERS_PAGE_SIZE,
  skip = 0,
}: FetchUsersPageParams = {}): Promise<UsersResponse> {
  const { data } = await apiClient.get<UsersResponse>('/users', {
    params: { limit, skip },
  });
  return data;
}

export async function fetchAllUsers(): Promise<User[]> {
  const { data } = await apiClient.get<UsersResponse>('/users', {
    params: { limit: 250, skip: 0 },
  });
  return data.users;
}

export async function fetchUserById(id: number): Promise<User> {
  const { data } = await apiClient.get<User>(`/users/${id}`);
  return data;
}
