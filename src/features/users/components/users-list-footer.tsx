import { ActivityIndicator, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

interface UsersListFooterProps {
  isLoadingMore: boolean;
  hasMore: boolean;
}

export function UsersListFooter({ isLoadingMore, hasMore }: UsersListFooterProps) {
  if (isLoadingMore) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="small" />
        <ThemedText type="small" themeColor="textSecondary">
          Loading more...
        </ThemedText>
      </ThemedView>
    );
  }

  if (!hasMore) {
    return (
      <ThemedText type="small" themeColor="textSecondary" style={styles.endMessage}>
        No more users to load.
      </ThemedText>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
  },
  endMessage: {
    textAlign: 'center',
    paddingVertical: Spacing.three,
  },
});
