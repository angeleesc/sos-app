import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../theme/colors';

interface AvatarBadgeProps {
  initials: string;
  size?: number;
  variant?: 'primary' | 'dark' | 'soft';
}

export function AvatarBadge({
  initials,
  size = 44,
  variant = 'primary',
}: AvatarBadgeProps) {
  const bg =
    variant === 'dark'
      ? '#1E293B'
      : variant === 'soft'
      ? Colors.primarySoft
      : Colors.primary;
  const textColor = variant === 'soft' ? Colors.primary : Colors.white;

  return (
    <View
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.32),
          backgroundColor: bg,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: textColor, fontSize: Math.round(size * 0.29) },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
  },
});
