import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../theme/colors';
import { DynamicIcon } from '../atoms/DynamicIcon';

interface CategoryCellProps {
  label: string;
  icon: string;
  hasRightBorder: boolean;
  hasBottomBorder: boolean;
  onPress: () => void;
}

export function CategoryCell({
  label,
  icon,
  hasRightBorder,
  hasBottomBorder,
  onPress,
}: CategoryCellProps) {
  return (
    <TouchableOpacity
      style={[
        styles.cell,
        hasRightBorder && styles.rightBorder,
        hasBottomBorder && styles.bottomBorder,
      ]}
      onPress={onPress}
      activeOpacity={0.72}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <DynamicIcon
        name={icon}
        size={28}
        color={Colors.textPrimary}
        strokeWidth={1.75}
      />
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: '50%',
    height: 76,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 10,
  },
  rightBorder: {
    borderRightWidth: 1,
    borderRightColor: Colors.cardBorder,
  },
  bottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
  },
  label: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});
