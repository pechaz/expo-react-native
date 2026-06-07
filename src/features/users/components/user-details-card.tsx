import { Image } from 'expo-image';
import { I18nManager, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { User } from '@/features/users/types/user';

interface UserDetailsCardProps {
  user: User;
}

interface DetailRowProps {
  label: string;
  value: string;
}

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <View style={styles.row}>
      <ThemedText type="smallBold" style={styles.label}>
        {label}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary" style={styles.value}>
        {value}
      </ThemedText>
    </View>
  );
}

export function UserDetailsCard({ user }: UserDetailsCardProps) {
  const fullAddress = [
    user.address.address,
    user.address.city,
    user.address.state,
    user.address.postalCode,
    user.address.country,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <View style={styles.header}>
        <Image
          source={{ uri: user.image }}
          style={styles.avatar}
          contentFit="cover"
          cachePolicy="memory-disk"
        />
        <View style={styles.headerText}>
          <ThemedText type="subtitle" style={styles.name}>
            {user.firstName} {user.lastName}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {user.company.title} at {user.company.name}
          </ThemedText>
        </View>
      </View>

      <DetailRow label="Email" value={user.email} />
      <DetailRow label="Phone" value={user.phone} />
      <DetailRow label="Age" value={String(user.age)} />
      <DetailRow label="Gender" value={user.gender} />
      <DetailRow label="Birth Date" value={user.birthDate} />
      <DetailRow label="University" value={user.university} />
      <DetailRow label="Address" value={fullAddress} />
      <DetailRow label="Blood Group" value={user.bloodGroup} />
      <DetailRow label="Height" value={`${user.height} cm`} />
      <DetailRow label="Weight" value={`${user.weight} kg`} />
      <DetailRow label="Role" value={user.role} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  header: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    gap: Spacing.three,
    marginBottom: Spacing.two,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  headerText: {
    flex: 1,
    gap: Spacing.half,
  },
  name: {
    fontSize: 24,
    lineHeight: 30,
  },
  row: {
    flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  label: {
    flex: 1,
  },
  value: {
    flex: 2,
    textAlign: I18nManager.isRTL ? 'left' : 'right',
  },
});
