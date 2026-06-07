import { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { ErrorState } from '@/features/users/components/error-state';
import { LoadingState } from '@/features/users/components/loading-state';
import { TopMatchesList } from '@/features/users/components/top-matches-list';
import { UserDetailsCard } from '@/features/users/components/user-details-card';
import { useAllUsers, useUser } from '@/features/users/hooks/use-users';
import { useMatchesStore } from '@/features/users/store/matches-store';
import { getTopMatches } from '@/features/users/utils/match-users';

interface UserDetailsScreenProps {
  userId: number;
}

export function UserDetailsScreen({ userId }: UserDetailsScreenProps) {
  const { data: user, isLoading, isError, error, refetch } = useUser(userId);
  const { refetch: fetchAllUsers, isFetching: isFindingMatches } = useAllUsers();
  const topMatches = useMatchesStore((state) => state.topMatches);
  const setTopMatches = useMatchesStore((state) => state.setTopMatches);
  const clearMatches = useMatchesStore((state) => state.clearMatches);

  useEffect(() => {
    clearMatches();
  }, [userId, clearMatches]);

  const handleFindMatches = async () => {
    if (!user) {
      return;
    }

    const result = await fetchAllUsers();
    const allUsers = result.data;

    if (!allUsers?.length) {
      return;
    }

    setTopMatches(getTopMatches(user, allUsers));
  };

  if (isLoading) {
    return <LoadingState message="Loading user details..." />;
  }

  if (isError || !user) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : 'User not found.'}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView contentContainerStyle={styles.content}>
          <UserDetailsCard user={user} />

          <Pressable
            onPress={handleFindMatches}
            disabled={isFindingMatches}
            style={[styles.button, isFindingMatches && styles.buttonDisabled]}
          >
            <ThemedText type="smallBold" style={styles.buttonText}>
              {isFindingMatches ? 'Finding Matches...' : 'Find Matches'}
            </ThemedText>
          </Pressable>

          <TopMatchesList matches={topMatches} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  button: {
    backgroundColor: '#3c87f7',
    paddingVertical: Spacing.three,
    borderRadius: Spacing.two,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
  },
});
