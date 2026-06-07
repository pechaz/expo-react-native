import { useLocalSearchParams } from 'expo-router';

import { UserDetailsScreen } from '@/features/users/components/user-details-screen';

export default function UserDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = Number(id);

  return <UserDetailsScreen userId={userId} />;
}
