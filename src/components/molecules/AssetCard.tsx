import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { AssetItem } from '../../types/sos';
import { BadgePill } from '../atoms/BadgePill';
import { DynamicIcon } from '../atoms/DynamicIcon';

interface AssetCardProps {
  asset: AssetItem;
  onRequestAssistance: () => void;
}

export function AssetCard({ asset, onRequestAssistance }: AssetCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.leftRow}>
          <View style={styles.iconBox}>
            <DynamicIcon
              name={asset.icon}
              size={20}
              color={Colors.primary}
              strokeWidth={2.1}
            />
          </View>
          <View style={styles.flexOne}>
            <Text style={styles.typeLabel}>{asset.typeLabel}</Text>
            <Text style={styles.name} numberOfLines={1}>
              {asset.name}
            </Text>
            <Text style={styles.detail} numberOfLines={1}>
              {asset.detail}
            </Text>
          </View>
        </View>
        <BadgePill label="Protegido" tone="success" />
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.coverageText} numberOfLines={1}>
          {asset.coverage}
        </Text>
        <TouchableOpacity
          style={styles.assistBtn}
          onPress={onRequestAssistance}
          activeOpacity={0.8}
        >
          <Text style={styles.assistBtnText}>Solicitar asistencia</Text>
          <ArrowRight size={12} color={Colors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  card: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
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
  },
  typeLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  detail: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bottomRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  coverageText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.textSecondary,
    flex: 1,
  },
  assistBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 10,
  },
  assistBtnText: {
    fontSize: 11,
    fontWeight: '800',
    color: Colors.primary,
  },
});
