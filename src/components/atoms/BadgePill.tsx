import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../theme/colors';

export type BadgeTone = 'success' | 'primary' | 'warning' | 'neutral';

interface BadgePillProps {
  label: string;
  tone?: BadgeTone;
}

const TONE_STYLES: Record<BadgeTone, { bg: string; text: string }> = {
  success: { bg: Colors.successBg, text: Colors.success },
  primary: { bg: Colors.primarySoft, text: Colors.primary },
  warning: { bg: Colors.warningBg, text: '#B45309' },
  neutral: { bg: Colors.white, text: Colors.textSecondary },
};

export function BadgePill({ label, tone = 'neutral' }: BadgePillProps) {
  const palette = TONE_STYLES[tone];
  return (
    <View
      style={[
        styles.pill,
        { backgroundColor: palette.bg },
        tone === 'neutral' && styles.neutralBorder,
      ]}
    >
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  neutralBorder: {
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  text: {
    fontSize: 10,
    fontWeight: '800',
  },
});
