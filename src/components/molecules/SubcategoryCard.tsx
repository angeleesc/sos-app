import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { SubcategoryItem } from '../../types/sos';
import { BadgePill } from '../atoms/BadgePill';
import { DynamicIcon } from '../atoms/DynamicIcon';

interface SubcategoryCardProps {
  item: SubcategoryItem;
  onPress: () => void;
}

export function SubcategoryCard({ item, onPress }: SubcategoryCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.78}
    >
      <View style={styles.iconBox}>
        <DynamicIcon
          name={item.icon}
          size={20}
          color={Colors.textPrimary}
          strokeWidth={2}
        />
      </View>
      <View style={styles.flexOne}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.name}</Text>
          <BadgePill label={item.eta} tone="neutral" />
        </View>
        <Text style={styles.desc}>{item.desc}</Text>
        <View style={styles.ctaRow}>
          <Text style={styles.ctaText}>Ver asociados disponibles</Text>
          <ArrowRight size={13} color={Colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    flex: 1,
  },
  desc: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    lineHeight: 17,
    marginTop: 5,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  ctaText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
});
