import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AssetCard } from '../components/molecules/AssetCard';
import { Colors } from '../theme/colors';
import { AssetItem, AssetType, CategoryKey } from '../types/sos';

interface ActivosScreenProps {
  assets: AssetItem[];
  onRequestAssistance: (category: CategoryKey) => void;
}

type AssetFilter = 'todos' | AssetType;

const FILTERS: { key: AssetFilter; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'vehiculo', label: 'Vehículos' },
  { key: 'hogar', label: 'Hogar' },
  { key: 'mascota', label: 'Mascotas' },
];

export function ActivosScreen({
  assets,
  onRequestAssistance,
}: ActivosScreenProps) {
  const [filter, setFilter] = useState<AssetFilter>('todos');

  const filteredAssets =
    filter === 'todos' ? assets : assets.filter(item => item.type === filter);

  return (
    <View style={styles.cardWrapper}>
      <View style={styles.floatingCard}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterBar}
        >
          {FILTERS.map(item => {
            const active = filter === item.key;
            const label =
              item.key === 'todos'
                ? `${item.label} (${assets.length})`
                : item.label;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.filterBtn, active && styles.filterBtnActive]}
                onPress={() => setFilter(item.key)}
                activeOpacity={0.8}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          {filteredAssets.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                No hay activos registrados en esta categoría.
              </Text>
            </View>
          ) : (
            filteredAssets.map(asset => (
              <AssetCard
                key={asset.id}
                asset={asset}
                onRequestAssistance={() =>
                  onRequestAssistance(asset.targetCategory)
                }
              />
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  cardWrapper: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  floatingCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 28,
    padding: 16,
    shadowColor: '#780A2C',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.28,
    shadowRadius: 22,
    elevation: 8,
  },
  filterScroll: {
    flexGrow: 0,
    marginBottom: 12,
  },
  filterBar: {
    gap: 6,
    paddingBottom: 2,
  },
  filterBtn: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: Colors.surfaceMuted,
  },
  filterBtnActive: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.white,
    fontWeight: '800',
  },
  list: {
    gap: 12,
    paddingBottom: 6,
  },
  emptyBox: {
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.borderLight,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  assetCard: {
    padding: 14,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 10,
  },
  assetTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  assetLeft: {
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
  assetName: {
    fontSize: 13.5,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  assetDetail: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  protectedPill: {
    backgroundColor: Colors.successBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  protectedText: {
    fontSize: 10,
    fontWeight: '800',
    color: Colors.success,
  },
  assetBottom: {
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
