import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { Colors } from '../../theme/colors';

interface PreferenceRowProps {
  title: string;
  description: string;
  value: boolean;
  hasDivider?: boolean;
  onToggle: () => void;
}

export function PreferenceRow({
  title,
  description,
  value,
  hasDivider = false,
  onToggle,
}: PreferenceRowProps) {
  return (
    <View style={[styles.row, hasDivider && styles.divider]}>
      <View style={styles.flexOne}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#D1D5DB', true: '#F3A6BC' }}
        thumbColor={value ? Colors.primary : '#F9FAFB'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 11,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  title: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  desc: {
    fontSize: 10.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
