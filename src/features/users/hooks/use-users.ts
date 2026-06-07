import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { userKeys } from '@/features/users/api/query-keys';
import { fetchAllUsers, fetchUserById, fetchUsersPage } from '@/features/users/api/users-api';
import { USERS_PAGE_SIZE } from '@/features/users/constants';

export function useInfiniteUsers() {
  return useInfiniteQuery({
    queryKey: userKeys.infinite,
    queryFn: ({ pageParam }) => fetchUsersPage({ skip: pageParam, limit: USERS_PAGE_SIZE }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.users.length;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
}

export function useInfiniteUsersList() {
  const query = useInfiniteUsers();

  const users = useMemo(() => query.data?.pages.flatMap((page) => page.users) ?? [], [query.data]);

  return { ...query, users };
}

export function useAllUsers() {
  return useQuery({
    queryKey: userKeys.allUsers,
    queryFn: fetchAllUsers,
    enabled: false,
    staleTime: Infinity,
  });
}

export function useUser(id: number) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => fetchUserById(id),
    enabled: id > 0,
  });
}
