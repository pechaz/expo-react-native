export const userKeys = {
  all: ['users'] as const,
  infinite: ['users', 'infinite'] as const,
  allUsers: ['users', 'all'] as const,
  detail: (id: number) => ['users', id] as const,
};
