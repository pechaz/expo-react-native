import { useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { FlatList, Platform, RefreshControl, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { USER_LIST_ROW_HEIGHT } from '@/features/users/constants';
import { ErrorState } from '@/features/users/components/error-state';
import { LoadingState } from '@/features/users/components/loading-state';
import { UserListItem } from '@/features/users/components/user-list-item';
import { UsersListFooter } from '@/features/users/components/users-list-footer';
import { useInfiniteUsersList } from '@/features/users/hooks/use-users';
import type { User } from '@/features/users/types/user';

function Separator() {
  return <ThemedView style={styles.separator} />;
}

const ITEM_LAYOUT = (_: ArrayLike<User> | null | undefined, index: number) => ({
  length: USER_LIST_ROW_HEIGHT,
  offset: USER_LIST_ROW_HEIGHT * index,
  index,
});

export function UsersListScreen() {
  const router = useRouter();
  const {
    users,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteUsersList();

  const handleUserPress = useCallback(
    (user: User) => {
      router.push({
        pathname: '/users/[id]',
        params: { id: String(user.id) },
      });
    },
    [router],
  );

  const renderItem = useCallback(
    ({ item }: { item: User }) => <UserListItem user={item} onPress={handleUserPress} />,
    [handleUserPress],
  );

  const keyExtractor = useCallback((item: User) => String(item.id), []);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const listFooter = useMemo(() => {
    if (users.length === 0) {
      return null;
    }

    return <UsersListFooter isLoadingMore={isFetchingNextPage} hasMore={hasNextPage ?? false} />;
  }, [hasNextPage, isFetchingNextPage, users.length]);

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return (
      <ErrorState
        message={error instanceof Error ? error.message : undefined}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <FlatList
          data={users}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          getItemLayout={ITEM_LAYOUT}
          initialNumToRender={12}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={Platform.OS === 'android'}
          ItemSeparatorComponent={Separator}
          contentContainerStyle={styles.listContent}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.4}
          ListFooterComponent={listFooter}
          ListEmptyComponent={
            <ThemedText type="small" themeColor="textSecondary" style={styles.empty}>
              No users found.
            </ThemedText>
          }
        />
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
  title: {
    fontSize: 28,
    lineHeight: 34,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
  },
  listContent: {
    paddingVertical: Spacing.four,
  },
  separator: {
    height: Spacing.two,
  },
  empty: {
    textAlign: 'center',
    marginTop: Spacing.five,
  },
});
