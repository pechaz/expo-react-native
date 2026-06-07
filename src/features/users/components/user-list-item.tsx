import { Image } from 'expo-image';
import { memo } from 'react';
import { I18nManager, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { USER_LIST_ITEM_HEIGHT } from '@/features/users/constants';
import type { User } from '@/features/users/types/user';

interface UserListItemProps {
  user: User;
  onPress: (user: User) => void;
}

function UserListItemComponent({ user, onPress }: UserListItemProps) {
  return (
    <Pressable onPress={() => onPress(user)}>
      <ThemedView type="backgroundElement" style={styles.container}>
        <Image
          source={{ uri: user.image }}
          style={styles.avatar}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={200}
        />
        <View style={styles.content}>
          <ThemedText type="smallBold" numberOfLines={1}>
            {user.firstName} {user.lastName}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
            {user.address.city}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {`Age: ${user.age}`}
          </ThemedText>
        </View>
      </ThemedView>
    </Pressable>
  );
}

export const UserListItem = memo(UserListItemComponent);

const styles = StyleSheet.create({
  container: {
    height: USER_LIST_ITEM_HEIGHT,
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
    marginHorizontal: Spacing.three,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  content: {
    flex: 1,
    gap: Spacing.half,
  },
});
