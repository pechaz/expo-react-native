import { Image } from 'expo-image';
import { I18nManager, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { User } from '@/features/users/types/user';

interface TopMatchesListProps {
  matches: User[];
}

interface MatchCardProps {
  user: User;
  index: number;
}

function MatchCard({ user, index }: MatchCardProps) {
  return (
    <Animated.View entering={FadeInDown.delay(index * 120).springify()}>
      <ThemedView type="backgroundElement" style={styles.card}>
        <Image
          source={{ uri: user.image }}
          style={styles.avatar}
          contentFit="cover"
          cachePolicy="memory-disk"
        />
        <View style={styles.content}>
          <ThemedText type="smallBold">
            {user.firstName} {user.lastName}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {user.address.city} · Age {user.age}
          </ThemedText>
        </View>
      </ThemedView>
    </Animated.View>
  );
}

export function TopMatchesList({ matches }: TopMatchesListProps) {
  if (matches.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ThemedText type="smallBold" style={styles.title}>
        Top Matches
      </ThemedText>
      {matches.map((user, index) => (
        <MatchCard key={user.id} user={user} index={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
  },
  title: {
    fontSize: 18,
  },
  card: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.two,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  content: {
    flex: 1,
    gap: Spacing.half,
  },
});
